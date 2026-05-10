import {makeAutoObservable} from 'mobx';

export default class DeviceStore {
    constructor() {
        this._types = [
            /*{id:1, name: 'Холодильники'},
            {id:2, name: 'Смартфоны'},
            {id:3, name: 'Телевизоры'},
            {id:4, name: 'Ноутбуки'},
            */
        ]
        this._brands = [
           /* {id:1, name: 'Samsung'},
            {id:2, name: 'Apple'},
            {id:3, name: 'Honor'},
            {id:4, name: 'LG'},
            {id:5, name: 'Xiaomi'},
            */
            
        ]
        this._devices = [
           /* {id:1, name: 'Iphone 16 pro', price: 2700, rating: 5, img:`https://th.bing.com/th/id/OIP.k1o6hfVxnbgyuiYFTBVkCgHaEr?w=256&h=180&c=7&r=0&o=7&cb=ucfimg2&dpr=1.1&pid=1.7&rm=3&ucfimg=1`},
            {id:2, name: 'Samsung A55 G', price: 1800, rating: 5, img:`https://th.bing.com/th/id/OIP.epiKR1Hvx8AvSJsSUNcwLQHaHa?w=196&h=195&c=7&r=0&o=7&cb=ucfimg2&dpr=1.1&pid=1.7&rm=3&ucfimg=1`},
            {id:3, name: 'Honor 7A Pro', price: 649, rating: 3, img:`https://www.purposechurch.com/wp-content/uploads/2017/10/fpo400x300.png`},
            {id:4, name: 'Honor 8x', price: 777, rating: 5, img:`https://www.purposechurch.com/wp-content/uploads/2017/10/fpo400x300.png`},
            {id:5, name: 'Redmi 4A', price: 300, rating: 5, img:`https://www.purposechurch.com/wp-content/uploads/2017/10/fpo400x300.png`},*/
        ]
        this._selectedType = {}
        this._selectedBrand = {}
        makeAutoObservable(this)
    }

    setTypes(types) {
        this._types = types
    }
    setBrands(brands) {
        this._brands = brands
    }
    setDevices(devices) {
        this._devices = devices
    }
    setSelectedType(type) {
        this._selectedType = type
    }
    setSelectedBrand(brand) {
        this._selectedBrand = brand
    }

    get types() {
        return this._types
    }
    get brands() {
        return this._brands
    }
    get devices() {
        return this._devices
    }
    get selectedType() {
        return this._selectedType
    }
    get selectedBrand() {
        return this._selectedBrand
    }
}