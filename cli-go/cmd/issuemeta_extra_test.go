package cmd

import (
	"io"
	"net/http"
	"net/http/httptest"
	"os"
	"reflect"
	"strings"
	"sync"
	"testing"

	"github.com/piyush-gambhir/jira-cli/cli-go/internal/auth"
	"github.com/piyush-gambhir/jira-cli/cli-go/internal/client"
	"github.com/piyush-gambhir/jira-cli/cli-go/internal/config"
	"github.com/piyush-gambhir/jira-cli/cli-go/internal/output"
)

func runCreateMetaTest(t *testing.T, typeFlag string, handler func(w http.ResponseWriter, r *http.Request)) ([]string, string, error) {
	t.Helper()
	var (
		mu    sync.Mutex
		calls []string
	)
	ts := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		mu.Lock()
		calls = append(calls, r.Method+" "+r.URL.Path)
		mu.Unlock()
		handler(w, r)
	}))
	t.Cleanup(ts.Close)

	a, err := auth.New(config.Profile{Site: ts.URL, Token: "pat", AuthType: config.AuthPAT}, "", nil)
	if err != nil {
		t.Fatal(err)
	}
	oldClient := jiraClient
	oldFormat := outFormat
	jiraClient = client.NewClient(a, "2", false, false)
	outFormat = output.FormatJSON
	t.Cleanup(func() {
		jiraClient = oldClient
		outFormat = oldFormat
	})

	origStdout := os.Stdout
	pr, pw, err := os.Pipe()
	if err != nil {
		t.Fatal(err)
	}
	os.Stdout = pw
	t.Cleanup(func() { os.Stdout = origStdout })

	cmd := newIssueCreateMetaCmd()
	if typeFlag != "" {
		if err := cmd.Flags().Set("type", typeFlag); err != nil {
			_ = pw.Close()
			t.Fatal(err)
		}
	}
	runErr := cmd.RunE(cmd, []string{"ABC"})
	_ = pw.Close()
	outBytes, _ := io.ReadAll(pr)
	_ = pr.Close()

	mu.Lock()
	defer mu.Unlock()
	return append([]string(nil), calls...), string(outBytes), runErr
}

func TestCreateMetaSkipsIssueTypesForNumericID(t *testing.T) {
	handler := func(w http.ResponseWriter, r *http.Request) {
		switch r.URL.Path {
		case "/rest/api/2/issue/createmeta/ABC/issuetypes":
			_, _ = w.Write([]byte(`{"values":[{"id":"10004","name":"Bug"}]}`))
		case "/rest/api/2/issue/createmeta/ABC/issuetypes/10004":
			_, _ = w.Write([]byte(`{"values":[{"fieldId":"summary","name":"Summary","required":true}]}`))
		default:
			http.Error(w, `{"errorMessages":["issue type not found"]}`, http.StatusNotFound)
		}
	}

	t.Run("numeric ID makes one request", func(t *testing.T) {
		calls, out, err := runCreateMetaTest(t, "10004", handler)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		want := []string{"GET /rest/api/2/issue/createmeta/ABC/issuetypes/10004"}
		if !reflect.DeepEqual(calls, want) {
			t.Fatalf("calls = %v; want %v", calls, want)
		}
		if !strings.Contains(out, `"summary"`) {
			t.Fatalf("output missing summary field: %s", out)
		}
	})

	t.Run("type name resolves via issuetypes first", func(t *testing.T) {
		calls, out, err := runCreateMetaTest(t, "Bug", handler)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		want := []string{
			"GET /rest/api/2/issue/createmeta/ABC/issuetypes",
			"GET /rest/api/2/issue/createmeta/ABC/issuetypes/10004",
		}
		if !reflect.DeepEqual(calls, want) {
			t.Fatalf("calls = %v; want %v", calls, want)
		}
		if !strings.Contains(out, `"summary"`) {
			t.Fatalf("output missing summary field: %s", out)
		}
	})

	t.Run("empty type lists issue types", func(t *testing.T) {
		calls, out, err := runCreateMetaTest(t, "", handler)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		want := []string{"GET /rest/api/2/issue/createmeta/ABC/issuetypes"}
		if !reflect.DeepEqual(calls, want) {
			t.Fatalf("calls = %v; want %v", calls, want)
		}
		if !strings.Contains(out, `"10004"`) {
			t.Fatalf("output missing issue type id: %s", out)
		}
	})

	t.Run("signed digits are not treated as numeric IDs", func(t *testing.T) {
		for _, ref := range []string{"-1", "+1"} {
			calls, _, err := runCreateMetaTest(t, ref, handler)
			if err == nil || !strings.Contains(err.Error(), "no creatable issue type matching") {
				t.Fatalf("ref %q: err = %v; want no creatable issue type error", ref, err)
			}
			want := []string{"GET /rest/api/2/issue/createmeta/ABC/issuetypes"}
			if !reflect.DeepEqual(calls, want) {
				t.Fatalf("ref %q: calls = %v; want %v", ref, calls, want)
			}
		}
	})

	t.Run("unknown numeric ID returns server error in one request", func(t *testing.T) {
		calls, _, err := runCreateMetaTest(t, "99999", handler)
		if err == nil || !strings.Contains(err.Error(), "issue type not found") {
			t.Fatalf("err = %v; want server error", err)
		}
		want := []string{"GET /rest/api/2/issue/createmeta/ABC/issuetypes/99999"}
		if !reflect.DeepEqual(calls, want) {
			t.Fatalf("calls = %v; want %v", calls, want)
		}
	})
}
