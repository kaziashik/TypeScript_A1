//Problem 1:

const  filterEvenNumbers =(input: number[] ):number[]=>{
    const newarray: number[]=[];
    input.forEach(data=>{
        if(data%2===0){
            newarray.push(data)
        }
    })
    return newarray;
 } 
//  console.log(filterEvenNumbers([1, 2, 3, 4, 5, 6]));




//Problem 2:

const reverseString =(input: string):string=>{
    const reversed : string=input.split("").reverse().join("");
    return reversed;
}
// console.log(reverseString("typescript"));




//Problem 3:

type StringOrNumber = string | number;

const checkType = (data:  StringOrNumber) =>{
    if( typeof data==="number"){
        return "Number"
    }
    else{
        return "String"
    } 
}
// console.log(checkType(42));



//Problem 4:

const getProperty =<T, K extends keyof T> (obj: T, key: K )=>{
         return obj[key]
}
const user = { id: 1, name: "John Doe", age: 21 };

// console.log(getProperty(user, "name"));



//Problem 5:

interface Book{
    title: string;
    author: string;
    publishedYear: number
}

const myBook = { title: "TypeScript Guide", author: "Jane Doe", publishedYear: 2024 };
const toggleReadStatus=(obj: Book)=>{
    return {
        ...obj,
        isRead: true
    }
}

// console.log(toggleReadStatus(myBook));




///Problem 6:

class Person{
 name: string;
 age: number

 constructor (name: string, age: number){
    this.name=name;
    this.age=age;
 }
}

class Student extends Person{
    grade: string;
    constructor(name:string, age:number,grade: string){
        super(name,age)
        this.grade=grade
    }
    getDetails() {
        return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`
    }
}

const student = new Student("Alice", 20, "A");
// console.log(student.getDetails());



//Problem 7

const getIntersection= (arr1: number[], arr2: number[]): number[]=>{
    let newarry: number[]=[];

    arr1.forEach(data=>{
        arr2.forEach(data2=>{
            if(data===data2){
            newarry.push(data)
            }
        })
    })

    return newarry;
}

// console.log(getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]));