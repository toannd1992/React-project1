// import { useEffect, useState } from "react";

function CreateItem(props) {
  const { onReload, category } = props;

  const openModal = () => {
    document.querySelector("#modal").classList.add("modal--active");
    document.querySelector(".overlay").classList.add("overlay--active");
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    document.querySelector("#modal").classList.remove("modal--active");
    document.querySelector(".overlay").classList.remove("overlay--active");
    document.body.style.overflow = "";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // const newData = {};
    // for (let i = 0; i < 7; i++) {
    //   newData[e.target[i].name] = e.target[i].value;
    // }

    const newData = Object.fromEntries(new FormData(e.target).entries());

    // POST thêm sản phẩm
    try {
      fetch("http://localhost:3000/products", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newData),
      })
        .then((res) => res.json())
        .then((data) => {
          if (data) {
            alert("Thêm sản phẩm thành công");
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
      <button onClick={openModal}>Thêm sản phẩm mới</button>
      <div onClick={closeModal} className="overlay"></div>
      <div className="modal" id="modal">
        <form onSubmit={handleSubmit}>
          <table>
            <tbody>
              <tr>
                <td>Tiêu Đề</td>
                <td>
                  <input type="text" name="title" required></input>
                </td>
              </tr>
              <tr>
                <td>Danh Mục</td>
                <td>
                  <select name="category">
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
                  <input type="text" name="price" required></input>
                </td>
              </tr>
              <tr>
                <td>Giảm giá</td>
                <td>
                  <input type="text" name="rating" required></input>
                </td>
              </tr>
              <tr>
                <td>Số lượng còn lại</td>
                <td>
                  <input type="text" name="stock" required></input>
                </td>
              </tr>
              <tr>
                <td>Đường dẫn ảnh</td>
                <td>
                  <input type="text" name="thumbnail" required></input>
                </td>
              </tr>
              <tr>
                <td>Mô tả</td>
                <td>
                  <textarea
                    rows={4}
                    placeholder="Nhập mô tả..."
                    name="description"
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
                  <button className="update">Tạo Mới</button>
                </td>
              </tr>
            </tbody>
          </table>
        </form>
      </div>
    </>
  );
}

export default CreateItem;
