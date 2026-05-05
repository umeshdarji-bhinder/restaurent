import { useContext } from 'react';
import TableCartContext from './TableCartContext';

const useTableCart = () => {
  return useContext(TableCartContext);
};

export default useTableCart;

