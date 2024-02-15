package handlers

import (
	"log"
	"net/http"

	. "server/server/internal"

	"github.com/gorilla/websocket"
)

func Handler(w http.ResponseWriter, r *http.Request) {
	var upgrader = websocket.Upgrader{
		ReadBufferSize:  1024,
		WriteBufferSize: 1024,
		CheckOrigin: func(r *http.Request) bool {
			return true
		},
	}
	websocket, err := upgrader.Upgrade(w, r, nil)
	if err != nil {
		log.Println(err)
		return
	}
	log.Println("Websocket connection established")
	defer websocket.Close()
	Listen(websocket)
}

func Listen(conn *websocket.Conn) {
	defer conn.Close()
	for {
		messageType, messageContent, err := conn.ReadMessage()
		if err != nil {
			return
		}
		newScore := ReadInput(messageContent)
		StoreData(newScore)
		if err := conn.WriteMessage(messageType, messageContent); err != nil {
			log.Println(err)
			return
		}
	}
}
