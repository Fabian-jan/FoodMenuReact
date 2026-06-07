import MenuItem from './MenuItem';

interface FoodItem {
    id: number;
    itemName: string;
    description: string;
    foodImage: string;
    price: number;
    isFavorite: boolean;
}

interface MenuListProps{
    foodItems: FoodItem[];
}

function MenuList({ foodItems }: MenuListProps) {
  console.log(foodItems);

  return (
    <>
      {foodItems.map(foodItem =>(
        <MenuItem key={foodItem.id} foodItem={foodItem} />
      ))}
    </>
  );
}

export default MenuList;