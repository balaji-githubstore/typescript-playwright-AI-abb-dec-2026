export async function add(a:number,b:number):Promise<number>
{
    return a+b;
}

const res=add(4,4)
console.log(res);