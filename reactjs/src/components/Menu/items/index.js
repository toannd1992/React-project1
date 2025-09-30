import { useState, useEffect } from "react";
import EditItem from "../EditItem";
import DeleteItem from "../DeleteItem";

let api = "http://localhost:3000/products";

function Items(props) {
  const { reload, onReload, category } = props;
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch(api)
      .then((res) => res.json())
      .then((data) => {
        setData(data.reverse());
      });
  }, [reload]);

  return (
    <>
      {data.map((item) => (
        <div className="items" key={item.id}>
          <div className="items__img">
            <img src={item.thumbnail} alt={item.title}></img>
          </div>
          <h2>{item.title}</h2>
          <p>
            <span>{item.price}</span>$
          </p>
          <span>{item.rating}%</span>
          <div className="button">
            <EditItem
              key={item.id}
              item={item}
              onReload={onReload}
              category={category}
            />
            <DeleteItem item={item} onReload={onReload} />
          </div>
        </div>
      ))}
    </>
  );
}
export default Items;
