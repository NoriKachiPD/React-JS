import React from 'react';
import { useCartContext } from '../../context/cartContext';
import { useNavigate } from 'react-router-dom';
import './Cart.scss';

const Cart = () => {
  const { cart, clearCart } = useCartContext();
  const navigate = useNavigate();

  // Tính tổng giá giỏ hàng
  const calculateTotal = () => {
    return cart.reduce((total, item) => total + item.price, 0);
  };

  const handleBuyClick = () => {
    const confirmBuy = window.confirm('Bạn có muốn xác nhận mua hàng?');
    if (confirmBuy) {
      alert('Đặt mua hàng thành công');
      clearCart();
    } else {
      alert('Đặt mua hàng thất bại');
    }
  };

  const handleBackToHome = () => {
    navigate('/home');
  };

  return (
    <div className="cart">
      <h1>Giỏ Hàng</h1>
      {cart.length === 0 ? (
        <p id='CartEmpty'>Giỏ hàng trống.</p>
      ) : (
        <>
          <table className="cart-table">
            <thead>
              <tr>
                <th>Hình Ảnh</th>
                <th>Tên Sản Phẩm</th>
                <th>Giá</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <tr key={item.id}>
                  <td>
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      style={{
                        width: '80px',
                        height: '80px',
                        objectFit: 'cover',
                        borderRadius: '10px',
                      }}
                    />
                  </td>
                  <td>{item.title}</td>
                  <td>{item.price}$</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="cart-summary">
            <p id="Sum">Tổng Giá: {calculateTotal()}$</p>
            <button onClick={handleBuyClick} className="btn-buy">
              Mua Hàng
            </button>
          </div>
        </>
      )}

      {/* Nút quay lại Trang Chủ */}
      <div className="cart-home-btn">
        <button onClick={handleBackToHome} className="btn-home">
          Quay Lại Trang Chủ
        </button>
      </div>
    </div>
  );
};

export default Cart;