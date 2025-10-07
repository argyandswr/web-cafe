import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import type { ICart, IMenu } from "../../types/order";
import { getMenus, searchMenus } from "../../services/menu.service";
import styles from "./CreateOrder.module.css";
import Button from "../ui/Button";
import { filters, tables } from "./CreateOrder.constants";
import Input from "../ui/Input";
import Select from "../ui/Select";
import { createOrder } from "../../services/order.service";

const CreateOrder = () => {
  const [menus, setMenus] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const [carts, setCarts] = useState<ICart[]>([]);
  const category = searchParams.get("category");
  const search = searchParams.get("search")

  useEffect(() => {
    const fetchOrder = async () => {
      const result = await getMenus(category as string);
      setMenus(result.data);
    };
    fetchOrder();
  }, [category]);

  const handleSearch = (event: FormEvent) => {
    event.preventDefault();
    const form = event.target as HTMLFormElement; 

    const search = form.search.value; 
    if (!search) {
      setSearchParams({});
    } else {
      setSearchParams({ search: search });
    }
  }
  useEffect(() => {
    const fetchOrder = async () => {
      const result = await searchMenus(search as string);
      setMenus(result.data);
    };
    fetchOrder();
  }, [search]);


  const handleAddToCart = (type: string, name: string, id: string) => {
    const itemIsInCart = carts.find((item: ICart) => item.menuItemId === id); 

    if (type === 'increment') {
      if (itemIsInCart) {
        setCarts( carts.map((item: ICart) => item.menuItemId === id ? {...item, quantity: item.quantity + 1} : item))
      } else {
        setCarts([...carts, {menuItemId: id, name, quantity: 1}]);
      }
    } else {
      if (itemIsInCart && itemIsInCart.quantity <=   1) {
        setCarts(carts.filter((item: ICart) => item.menuItemId !== id)); 
      } else {
        setCarts(carts.map((item: ICart) => item.menuItemId === id ? {...item, quantity: item.quantity - 1} : item))
      }
    }
  }

  const navigate = useNavigate();

  const handleOrder = async (event: FormEvent) => {
    event.preventDefault(); 
    const form = event.target as HTMLFormElement; 
    const payload = {
      customerName: form.customerName.value, 
      tableNumber: form.tableNumber.value, 
      cart: carts.map((item: ICart) => ({
        menuItemId: item.menuItemId,
        quantity: item.quantity, 
        notes: '',
      })), 
    }
    await createOrder(payload);
    return navigate('/orders');
  }

  return (
    <main className={styles.create}>
      <div className={styles.menu}>
        <h1>Explore Our Best Menu</h1>
          <form className={styles.search} onSubmit={handleSearch}>
            <Input id="search" label="" name="search" placeholder="Search Menu" />
            <Button type="submit" color="secondary">Search</Button>
          </form>
        <div className={styles.filter}>
          {filters.map((filter) => (
            <Button
              type='button'
              color={
                (!category && filter === "All") || filter === category
                  ? "primary"
                  : "secondary"
              }
              key={filter}
              onClick={() => {
                setSearchParams(filter === "All" ? {} : { category: filter });
              }}
            >
              {filter}
            </Button>
          ))}
        </div>
        <div className={styles.list}>
          {menus.map((item: IMenu) => (
            <div className={styles.item}>
              <img
                src={item.image_url}
                alt={item.name}
                className={styles.image}
              />
              <h2>{item.name}</h2>
              <div className={styles.bottom}>
                <p className={styles.price}>${item.price}</p>
                <Button onClick={() => handleAddToCart('increment', item.name, item.id)}>Add to cart</Button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <form className={styles.form} onSubmit={handleOrder}>
        <div>
          <div className={styles.header}>
            <h2 className={styles.title}>Customer Information</h2>
            <Link to='/orders'>
              <Button color='cancel'>Cancel</Button>
            </Link>
          </div>
          <div className={styles.input}>
            <Input
              id='name'
              label='Name'
              name='customerName'
              placeholder='Insert Name'
              required
            />
            <Select
              id='table'
              label='Table Number'
              name='tableNumber'
              options={tables}
              required
            />
          </div>
        </div>
        <div>
          <div className={styles.header}>
            <h2 className={styles.title}>Current Order</h2>
          </div>
          {carts.length > 0 ? (
            <div className={styles.cart}>
              {carts.map((item: ICart) => (
                <div className={styles.item} key={item.menuItemId}>
                  <h4 className={styles.name}>{item.name}</h4>
                  <div className={styles.quantity}>
                    <Button onClick={() => handleAddToCart('decrement', item.name as string, item.menuItemId)} color="secondary">
                      -
                    </Button>
                    <div className={styles.number}>{item.quantity}</div>
                    <Button onClick={() => handleAddToCart('increment', item.name as string, item.menuItemId)} color="secondary">
                      +
                    </Button>

                  </div>
                </div>
                
              ))}
              <Button type="submit" >Order</Button>
            </div>
          ) : (
              <div className={styles.cart}>
                <h4>Cart is empty</h4>
              </div>
          )}
        </div>
      </form>
    </main>
  );
};

export default CreateOrder;
