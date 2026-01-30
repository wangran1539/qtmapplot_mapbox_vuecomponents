export default class eventEmitter {
    constructor() {  
        this.rtti = 'eventEmitter'
        this.events = {};  
    }  

    // 订阅事件  
    on(eventName, callback) {  
        if (!this.events[eventName]) {  
            this.events[eventName] = [];  
        }  
        this.events[eventName].push(callback);  
    }  

    // 取消订阅事件  
    off(eventName, callback) {  
        if (this.events[eventName]) {  
            this.events[eventName] = this.events[eventName].filter(cb => cb !== callback);  
        }  
    }  

    // 发布事件  
    emit(eventName, ...args) {  
        if (this.events[eventName]) {  
            this.events[eventName].forEach(callback => {  
                callback(...args);  
            });  
        }  
    }  

    // 一次性订阅事件（发布后自动取消订阅）  
    once(eventName, callback) {  
        const wrapper = (...args) => {  
            callback(...args);  
            this.off(eventName, wrapper);  
        };  
        this.on(eventName, wrapper);  
    }
}

