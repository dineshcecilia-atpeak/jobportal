import React from 'react';

interface CompoProps {
  var1: string;
  var2: string;
}

interface arr{
  var1:number[]
}
export const Compo: React.FC<CompoProps> = ({ var1, var2 }) => {
  return (
    <div>
      <h1>Test Component</h1>
      <p>Variable 1: {var1}</p>
      <p>Variable 2: {var2}</p>
    </div>
  );
};
export const Compo2: React.FC<arr> = ({var1}) => {
  return (
    <div>
      <h1>Test Component</h1>
      <p>Variable 1: {var1}</p>
      
    </div>
  );
};

const Test: React.FC = () => {
  const [arr] = React.useState<number[]>([1,2,3]);
    return (
      
     
      <div>
        <Compo var1="Hello" var2="World" />
        <Compo var1="bye" var2="bye" />
        <Compo2 var1={arr} />
      </div>
     
    
    );
  };
  
  export default Test;



  