import { useDispatch, useSelector } from 'react-redux';
import Button from '../../ui/Button';
import {
  decreseItem,
  deleteItem,
  getTotalQuantity,
  increaseItem,
} from './cartSlice';

function UpdateItemQty({ pizzaId }) {
  const dispatch = useDispatch();

  const totalQuantity = useSelector(getTotalQuantity(pizzaId));

  return (
    <div className="flex items-center gap-1 md:gap-3">
      <Button type="round" onClick={() => dispatch(increaseItem(pizzaId))}>
        +
      </Button>
      <p>{totalQuantity}</p>
      <Button type="round" onClick={() => dispatch(decreseItem(pizzaId))}>
        -
      </Button>
    </div>
  );
}

export default UpdateItemQty;
