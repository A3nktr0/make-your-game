package main

import (
	"fmt"
	"net/http"
	. "server/server/handler"
)

func main() {
	http.HandleFunc("/ws", Handler)
	fmt.Println("Server is listening on port 8080")
	http.ListenAndServe(":8080", nil)
}
