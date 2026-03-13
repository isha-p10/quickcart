function HeaderComponent({ cartItemCount, onCartClick }) {
  return (
    <header>
      <h1>QuickCart</h1>
      <button className="cart-icon-btn" onClick={onCartClick}>
  🛒
  {cartItemCount > 0 && (
    <span className="cart-badge">{cartItemCount}</span>
  )}
</button>
    </header>
    
  );
}

export default HeaderComponent;