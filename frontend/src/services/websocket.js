import SockJS from 'sockjs-client';
import Stomp from 'stompjs';

let stompClient = null;

export const connectWebSocket = (onMessageReceived) => {
    const socket = new SockJS('http://localhost:8082/ws-queue');
    stompClient = Stomp.over(socket);
    stompClient.connect({}, () => {
        console.log("Connected to WebSocket");
        stompClient.subscribe('/topic/queue/updates', (msg) => {
            onMessageReceived(JSON.parse(msg.body));
        });
    }, (err) => {
        console.error("WebSocket Connection Error:", err);
    });
};

export const subscribeToService = (serviceId, onMessageReceived) => {
    if (stompClient && stompClient.connected) {
        return stompClient.subscribe(`/topic/queue/${serviceId}`, (msg) => {
            onMessageReceived(JSON.parse(msg.body));
        });
    }
    return null;
};
