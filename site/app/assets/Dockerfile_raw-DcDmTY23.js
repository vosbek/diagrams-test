var e=`# Built from the repo root (docker-compose.yml): go generate reads proto/fees.proto.
FROM golang:1.24 AS build
RUN apt-get update && apt-get install -y protobuf-compiler && \\
    go install google.golang.org/protobuf/cmd/protoc-gen-go@v1.34.2 && \\
    go install google.golang.org/grpc/cmd/protoc-gen-go-grpc@v1.4.0
WORKDIR /src
COPY proto ./proto
COPY services/fees ./services/fees
WORKDIR /src/services/fees
RUN go generate ./... && CGO_ENABLED=0 go build -o /fees .

FROM gcr.io/distroless/static
COPY --from=build /fees /fees
EXPOSE 9091 8081
ENTRYPOINT ["/fees"]
`;export{e as default};