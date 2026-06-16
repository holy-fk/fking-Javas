/**
 * object , 具有属性写行为
 * oo: 三大特征：封装， 继承， 与 多态
 */

let obj1 = {}
obj1.name = "草三"
obj1.age = 23;
console.log(obj1);
let obj2 = {
    name: "list",
    age: 23
}


let stu1 = {
    stuNo: 10,
    stuName: "张三",
    study:  () => { // not use arrow function, since arrow function does not have its own 'this'
        console.log("this in study: ", this); // this will refer to the global object, not stu1
        return this.stuName += "正在学习";
    },
    eat() {
        return this.stuName += "正在吃饭";
    },
    run: function () {
        return this.stuName += "正在跑步";
    }
}

console.log(stu1.study());
console.log(stu1.eat());
console.log(stu1.run());


// 2. 使用构造函数 创建对象
function Student(stuNo, stuName) {
    this.stuNo = stuNo;
    this.stuName = stuName;
    this.study = function () {
        return this.stuName += "正在学习";
    }
}

let stu2 = new Student(20, "wangwu");
console.log(stu2);
console.log(stu2.study());

let stu3 = new Student(30, "zhaoliu");
console.log(stu3);
console.log(stu3.study());

let obj3 = new Object();
obj3.name = "lisi";
obj3.age = 23;
console.log(obj3);


for (let key in stu1) {
    console.log(key, stu1[key]);
}



let obj4 = obj3;
obj4.name = "software engineering";
console.log(obj3); // obj3.name will also be changed to "software engineering", since obj4 and obj3 reference the same object in memory

function deepCopy(obj) {
    let o = {};
    for (let key in obj) {
        if (typeof obj[key] === "object") {
            o[key] = deepCopy(obj[key]);
        } else {
            o[key] = obj[key];
        }
    }
    return o;
}

let obj5 = deepCopy(obj3);
obj5.name = "deep copy";
console.log(obj3); // obj3.name will still be "software engineering", since obj5 is a deep copy of obj3


random = Math.random();
console.log(random);
// 0.0 <= random < 1.0
// we need 20 to 100, so we need to multiply random by 80, and then add 20
let randomInt = Math.floor(random * 80) + 20; // Math.floor will round down to the nearest integer
console.log(randomInt);

// we need 30 to 99,
let randomInt2 = Math.floor(random * 70) + 30; // Math.floor will round down to the nearest integer
console.log(randomInt2);

