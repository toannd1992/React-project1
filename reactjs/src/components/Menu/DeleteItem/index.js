function DeleteItem(props) {
  const { item, onReload } = props;
  const modalId = `deleteModal-${item.id}`;

  const openModal = () => {
    document
      .querySelector(`#deleteModal-${item.id}`)
      .classList.add("deleteItem--active");
    document.querySelector("#delete").classList.add("overlay--active");
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    document
      .querySelector(`#deleteModal-${item.id}`)
      .classList.remove("deleteItem--active");
    document.querySelector("#delete").classList.remove("overlay--active");
    document.body.style.overflow = "";
  };

  const deleteItem = () => {
    fetch(`http://localhost:3000/products/${item.id}`, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then((data) => {
        if (data) {
          alert("Xóa sản phẩm thành công");
          closeModal();
          onReload();
        }
      })
      .catch((err) => console.error(err));
  };
  return (
    <>
      <button onClick={openModal}>Delete</button>
      <div className="overlay" id="delete"></div>
      <div className="deleteItem" id={modalId}>
        <div>Bạn có chắc chắn muốn xóa sản phẩm {item.title} không?</div>
        <div className="button-delete">
          <button onClick={deleteItem} className="btn-delete">
            Vẫn xóa!
          </button>
          <button onClick={closeModal} className="cancel">
            Hủy
          </button>
        </div>
      </div>
    </>
  );
}

export default DeleteItem;
