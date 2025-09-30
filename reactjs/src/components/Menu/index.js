import CreateItem from "./CreateItem";
import Items from "./items";
import "./menu.css";
import { useEffect, useState } from "react";

function Menu() {
  const [reload, setReload] = useState(false);
  const [category, setCategory] = useState([]);

  const Reload = () => {
    setReload(!reload);
  };

  useEffect(() => {
    fetch("http://localhost:3000/products")
      .then((res) => res.json())
      .then((data) => {
        let newCategory = [];
        for (let i = 0; i < data.length; i++) {
          newCategory[i] = data[i].category;
        }
        let new1 = new Set(newCategory);
        setCategory([...new1]);
      });
  }, []);

  return (
    <>
      <CreateItem onReload={Reload} category={category} />
      <div className="products__list">
        <Items reload={reload} onReload={Reload} category={category} />
      </div>
    </>
  );
}
export default Menu;
