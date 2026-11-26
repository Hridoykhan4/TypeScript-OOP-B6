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

const Age = 18



type VoterType = typeof Age extends number ? number : string;

  let nm: unknown = "Tanjim";

//   console.log((<string>nm).length);
(<string>nm).length

console.log((nm as string).charAt);