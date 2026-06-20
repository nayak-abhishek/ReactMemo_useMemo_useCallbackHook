import React from "react";

interface NumberProps {
    number: number;
}
const Sum = React.memo(({number}: NumberProps)=>{
    
    function calculateSum(): number{
      
        let sum = 0;

        for(let i=1;i<=number;i++){
            sum+=i;
        }

        return sum;

    }


    const total = calculateSum();

    console.log("Sum render");

    return (
        <>
        <h1>This is our Math Libraray</h1>
        <h2>Sum: {total}</h2>
        </>
    )


})


export default Sum;