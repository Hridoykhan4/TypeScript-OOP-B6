// type TObj = {
//     name: string;
//     age: number;
//     education?: {
//         college: string
//     }
// }
// export const obj : TObj = {
//     name: 'Jamal',
//     age: 12,
//     education: {
//         college: "MRM"
//     }
// }

// console.log(obj.name);


// function fn (input: null | number) : number  | string | undefined{
//         return 1
// }

// const func = (input: number) : number | string=> 1

// const fnRest = (...nums: number[]) => {
//     nums.map(n => n.toFixed(2))
// }

// const user = {
//     name: "jama"
// }

// const {name} = user

// console.log(name);

// const Age = 18



// type VoterType = typeof Age extends number ? number : string;

//   let nm: unknown = "Tanjim";

//   console.log((<string>nm).length);
// (<string>nm).length

// console.log((nm as string).charAt);


// function fn (input: number | string | null | 'bolda') {
//     if(typeof input === 'number') {
//         console.log(input * 2);
//     }
//     else if(typeof input === 'string') {
//         console.log(input.toUpperCase());
//     }
//     else{
//         console.log(input);
//     }
// }
 
// fn('asd')

//    type TUser = {
//      name: string;
//      age: number;
//    };


//     type Tlearner = {
//       attitude: "learning";
//     };


//     type Combined = TUser & Tlearner

//     interface IUser {
//         name: string;
//         roll: number
//     }

//     interface ILearner extends IUser {
//         role: 'admin' | "user"
//     }

//     const user : ILearner = {
//         name: 'sa',
//         role: 'user',
//         roll: 12
//     }




/* Generics */


// function identity <T> (value: T) : T[] {
//     return [value]
// }

// console.log(identity([1, 3]));

// interface IUser {
//     name: string;
//     age: number
// }

// interface ILearner <T extends {hobbies: string[]}> extends IUser {
//         data: T,
//         isLearned: boolean
// }

// const learner : ILearner<{hobbies: string[]}> = {
//         age: 12,
//         data: {
//             hobbies: ['asd']
//         },
//         isLearned: true,
//         name: '213'
// }


// function getProperty <T, K extends keyof T> (obj: T, key: K) : T[K] {
//     return obj[key]
// }

// console.log(getProperty(learner, 'isLearned'));

// Asynchronous

async function fetchUser () : Promise<string> {
        return 'str'
}

fetchUser().then(res => console.log(res))

const myPromise = () => new Promise((resolve, reject) => {
    const success = false;

    setTimeout(() => {
            if(success) {
                resolve('✅ Success')
            }
            else{
                reject('❌ Failed')
            }
    }, 1000);
})

// myPromise().then((result) => console.log(result)).catch(err => console.log(err))



    interface IUser {
        name: string;
        roll: number
    }

    interface ILearner extends IUser {
        role: 'admin' | "user"
    }

    type Result <T> = {
        [J in keyof T] : T[J]
    }

    const result : Result<ILearner> = {
        name: 'das',
        role: 'admin',
        roll: 12
   
    }