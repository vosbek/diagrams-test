var e=`// The fees service works out what a member owes for a late return. It keeps no data: the rates are
// set by the library committee and passed in the environment.
package main

//go:generate protoc -I ../../proto --go_out=feespb --go_opt=paths=source_relative --go-grpc_out=feespb --go-grpc_opt=paths=source_relative ../../proto/fees.proto

import (
	"log"
	"net"
	"net/http"
	"os"

	"google.golang.org/grpc"
	"google.golang.org/grpc/health"
	healthpb "google.golang.org/grpc/health/grpc_health_v1"

	"toolshed/fees/feespb"
)

func main() {
	lis, err := net.Listen("tcp", ":"+envOr("PORT", "9091"))
	if err != nil {
		log.Fatalf("listen: %v", err)
	}
	s := grpc.NewServer()
	feespb.RegisterFeesServer(s, &server{rules: rulesFromEnv()})
	healthpb.RegisterHealthServer(s, health.NewServer())

	go func() {
		mux := http.NewServeMux()
		mux.HandleFunc("/healthz", func(w http.ResponseWriter, _ *http.Request) { w.Write([]byte("ok")) })
		log.Println(http.ListenAndServe(":"+envOr("HEALTH_PORT", "8081"), mux))
	}()

	log.Printf("fees listening on %s", lis.Addr())
	if err := s.Serve(lis); err != nil {
		log.Fatalf("serve: %v", err)
	}
}

func envOr(name, fallback string) string {
	if v := os.Getenv(name); v != "" {
		return v
	}
	return fallback
}
`;export{e as default};