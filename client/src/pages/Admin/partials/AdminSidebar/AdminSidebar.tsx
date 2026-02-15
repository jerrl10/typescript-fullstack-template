import "./AdminSidebar.css";

export const AdminSidebar = () => {
  return (
    <aside id="admin-sidebar">
      <h4>Store</h4>
      <a href="/admin/products">Products</a>
      <a href="/admin/categories">Categories</a>
      <a href="/admin/orders">Orders</a>
      <h4>General</h4>
      <a href="/admin/collections">Collections</a>
      <a href="/admin/users">Users</a>
      <a href="/admin/settings">Settings</a>
    </aside>
  );
}
