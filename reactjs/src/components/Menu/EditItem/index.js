import { useEffect, useState } from "react";

function EditItem(props) {
  const { item, onReload, category } = props;
  const [data, setData] = useState([]);
  const modalId = `editModal-${item.id}`;

  const openModal = () => {
    document
      .querySelector(`#editModal-${item.id}`)
      .classList.add("editModal--active");
    document.querySelector("#edit").classList.add("overlay--active");
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    document
      .querySelector(`#editModal-${item.id}`)
      .classList.remove("editModal--active");
    document.querySelector("#edit").classList.remove("overlay--active");
    document.body.style.overflow = "";
  };
  useEffect(() => {
    setData(item);
  }, [item]);

  const handleSubmit = (e) => {
    e.preventDefault();
    // const newData = {};
    // for (let i = 0; i < 7; i++) {
    //   newData[e.target[i].name] = e.target[i].value;
    // }

    const editData = Object.fromEntries(new FormData(e.target).entries());
    // PATCH thêm sản phẩm
    try {
      fetch(`http://localhost:3000/products/${item.id}`, {
        method: "PATCH",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(editData),
      })
        .then((res) => res.json())
        .then((data) => {
          if (data) {
            alert("Sửa sản phẩm thành công");
            e.target.reset();
            closeModal();
            onReload();
          }
        });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <button onClick={openModal}>Edit</button>
      <div className="overlay" id="edit"></div>
      <div className="editModal" id={modalId}>
        <form onSubmit={handleSubmit}>
          <table>
            <tbody>
              <tr>
                <td>Tiêu Đề</td>
                <td>
                  <input
                    type="text"
                    name="title"
                    defaultValue={data.title}
                  ></input>
                </td>
              </tr>
              <tr>
                <td>Danh Mục</td>
                <td>
                  <select name="category" defaultValue={data.category}>
                    {(category || []).map((items, index) => (
                      <option key={index} value={items}>
                        {items}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
              <tr>
                <td>Giá</td>
                <td>
                  <input
                    type="text"
                    name="price"
                    defaultValue={data.price}
                  ></input>
                </td>
              </tr>
              <tr>
                <td>Giảm giá</td>
                <td>
                  <input
                    type="text"
                    name="rating"
                    defaultValue={data.rating}
                  ></input>
                </td>
              </tr>
              <tr>
                <td>Số lượng còn lại</td>
                <td>
                  <input
                    type="text"
                    name="stock"
                    defaultValue={data.stock}
                  ></input>
                </td>
              </tr>
              <tr>
                <td>Đường dẫn ảnh</td>
                <td>
                  <input
                    type="text"
                    name="thumbnail"
                    defaultValue={data.thumbnail}
                  ></input>
                </td>
              </tr>
              <tr>
                <td>Mô tả</td>
                <td>
                  <textarea
                    rows={4}
                    placeholder="Nhập mô tả..."
                    name="description"
                    defaultValue={data.description}
                  ></textarea>
                </td>
              </tr>
              <tr>
                <td>
                  <button type="button" onClick={closeModal} className="cancel">
                    Hủy
                  </button>
                </td>
                <td>
                  <button type="submit" className="update">
                    Update
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </form>
      </div>
    </>
  );
}

export default EditItem;
