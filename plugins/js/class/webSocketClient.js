/**
 * WebSocketClient 组件
 * @Author: zhangyan
 * @Date: 2025-04-01 16:48:20
 * 
 * 使用示例
 * const wsClient = new WebSocketClient('ws://192.168.3.55:9990/qtdistribution?subscribeType=1001',{
        autoReconnect: true,
        reconnectInterval: 1000,
        maxReconnectAttempts: 3,
        reconnectDecay: 2
    });
    wsClient.on('open' , ()=> {
        console.log('WebSocketClient Connected');
    })
    .on('message', (data) => {
        debugger
    })
    .on('reconnect', (attempt, delay) =>{
        console.log(`Reconnect attempt ${attempt}, next in ${delay}ms`);
    })
    .on('close', ()=> console.log('WebSocketClient closed'))
 * 
 * 
 */

class WebSocketClient {
    /**
     * WebSocket 客户端封装
     * @param { String } url WebSocket 服务地址
     * @param { Object } options 配置选项
     *  - autoReconnect: 是否自动重连(默认 true)
     *  - reconnectInterval: 重连间隔(ms) (默认 3000)
     *  - maxReconnectAttempts: 最大重连次数 (默认 5, 0表示无限)
     *  - reconnectDecay: 重连间隔增加倍数 (默认 1.5 实现指数退避)
     *  - heartbeatInterval: 心跳间隔(md) (默认 15000)
     *  - heartbeatMsg: 心跳消息内容 (默认 '{"type": "heartbeat"}')
     */
    constructor(url, options={}){
        // 配置合并
        this.config = {
            autoReconnect: true,
            reconnectInterval: 3000,
            maxReconnectAttempts: 5,
            reconnectDecay: 1.5,
            heartbeatInterval: 15000,
            heartbeatMsg: '{"type": "heartbeat"}',
            ...options
        };

        this.url = url,
        this.ws = null;
        this.reconnectTimer = null;  // 重连时间器
        this.heartbeatTimer = null;  // 心跳时间器
        this.messageQueue = [];  //消息队列
        this.isManualClose = false; // 是否手动关闭
        this.reconnectAttempts = 0;
        this.currentReconnectInterval = this.config.reconnectInterval;

        // 事件监听存储
        this.eventListeners = {
            open: [],
            close: [],
            error: [],
            message: [],
            reconnect: [],
            maxReconnect: []
        };

        this.connect();
    }

    // 建立连接
    connect(){
        this.isManualClose = false;
        try{
            this.ws = new WebSocket(this.url);
            
            this.ws.onopen = (event)=>{
                console.log('WebSocket connected');
                this.handleOpen(event);
            }

            this.ws.onclose = (event)=>{
                console.log('WebSocket closed');
                this.handleClose(event)
            }

            this.ws.onerror = (error) =>{
                console.log('WebSocket error:', error);
                this.emit('error', event)
            }

            this.ws.onmessage = (event) =>{
                this.handleMessage(event)
            }
        } catch (error){
            console.error('WebSocket init error:', error);
            this.handleDisconnection();
        }
    }

    // 连接成功处理
    handleOpen (event) {
        // 重置链接状态
        this.reconnectAttempts = 0;
        this.currentReconnectInterval = this.config.reconnectInterval;
        this.startHeartbeat();
        this.flushMessageQueue();
        this.emit('open', event);
    }

    // 连接关闭处理
    handleClose (event) {
        this.stopHeartbeat();
        this.emit('close', event);

        if(!this.isManualClose && this.config.autoReconnect){
           this.handleDisconnection();
        }
    }

    // 断开连接处理
    handleDisconnection(){
        //检查是否达到最大重连次数
        if(this.config.maxReconnectAttempts > 0 && this.reconnectAttempts >= this.config.maxReconnectAttempts){
            console.error(`Max reconnect attempts (${this.config.maxReconnectAttempts}) reached`);
            this.emit('maxReconnect');
            return;
        }

        this.reconnectAttempts++;
        this.scheduleReconnect();
    }

    // 消息处理
    handleMessage(event){
        // 过滤心跳响应
        if(event.data !== this.config.heartbeatMsg){
            this.emit('message', event.data);
        }
    }

    // 发送消息
    send(data){
        if(typeof data !== 'string'){
            try {
                data = JSON.stringify(data);
            } catch(error) {
                console.error('Message stringify error:', error);
                return false;
            }
        }

        if(this.isConnected()){
            this.ws.send(data);
            return true;
        }else{
            console.warn('WebSocket not connected, queuing message');
            this.messageQueue.push(data);
            return false;
        }
    }

    // 关闭连接
    close( code = 1000, reason = 'Normal closure'){
        this.isManualClose = true;
        this.stopHeartbeat();

        if (this.ws){
            this.ws.close(code, reason);
        }
    }

    // 重新连接
    reconnect(){
        this.close();
        this.connect();
    }

    // 检查连接状态
    isConnected(){
        return this.ws && this.ws.readyState === WebSocket.OPEN;
    }

    // 事件监听
    on(event, callback){
        if (this.eventListeners[event]){
            this.eventListeners[event].push(callback);
        }
        return this;
    }

    // 移除事件监听
    off(event, callback){
        if (this.eventListeners[event]){
            this.eventListeners[event] = this.eventListeners[event].filter( (cb) => cb !== callback );
        }
        return this;
    }

    // ---------------------私有方法----------------
    // 触发事件
    emit(event, ...args){
        if (this.eventListeners[event]){
            this.eventListeners[event].forEach((callback) => {
                try {
                    callback(...args);
                } catch (error){
                    console.error(`Event ${event} handler error:`, error);
                }
            });
        }
    }

    // 开始心跳检测
    startHeartbeat(){
        this.stopHeartbeat();

        if (this.config.heartbeatInterval > 0){
            this.heartbeatTimer = setInterval(()=>{
                if (this.isConnected()){
                    this.send(this.config.heartbeatMsg);
                }
            }, this.config.heartbeatInterval);
        }
    }

    // 停止心跳检测
    stopHeartbeat(){
        if(this.heartbeatTimer){
            clearInterval(this.heartbeatTimer);
            this.heartbeatTimer = null;
        }
    }

    // 安排重新连接
    scheduleReconnect(){
        if (this.reconnectTimer){
            clearTimeout(this.reconnectTimer);
        }
        console.log(`Attempting to reconnect (${this.reconnectAttempts}/${this.config.maxReconnectAttempts})...`);
        this.emit('reconnect', this.reconnectAttempts, this.currentReconnectInterval);
        this.reconnectTimer = setTimeout(() =>{
            this.connect();
            // 应用指数退避算法
            this.currentReconnectInterval *= this.config.reconnectDecay;
        }, this.currentReconnectInterval);
    }

    // 发送队列中的消息
    flushMessageQueue() {
        while (this.messageQueue.length > 0 && this.isConnected()){
            const message = this.messageQueue.shift();
            this.ws.send(message)
        }
    }
}
export default WebSocketClient;


