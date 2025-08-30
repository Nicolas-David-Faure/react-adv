import { useEffect, useRef, useState } from "react";
import { onChangeArgs, Product, InitialValues } from '../interfaces/interfaces';

interface useProductsArgs {
  onChange?: (args: onChangeArgs) => void;
  product: Product;
  value?: number;
  initialValues?: InitialValues;
}


export const useProduct = ({
  onChange,
  product,
  value = 0,
  initialValues
}: useProductsArgs) => {


  const [counter, setCounter] = useState(initialValues?.count || value);
  const isMounted =  useRef(false)


  const increaseBy = (value: number) => {
    const newValue = Math.max(counter + value, 0)
    if(initialValues?.maxCount && (initialValues.maxCount < newValue) ) return



    setCounter(newValue);
    onChange && onChange({ product, count: newValue });
  };



  const reset =() => {
    setCounter(initialValues?.count || value)
  }


  useEffect(() => {
    if(!isMounted.current) return
    setCounter(value)
  }, [value])

  useEffect(()=> {
    isMounted.current =  true
  },[])


 
  return {
    counter,
    increaseBy,
    maxCount: initialValues?.maxCount,
    isMaxCountReached: !!initialValues?.count && initialValues.maxCount === counter,
    reset
  }
}