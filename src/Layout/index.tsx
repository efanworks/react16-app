import { useEffect, useState } from "react";
import { NavLink, Outlet } from "react-router";

export default function Layout() {

  return (
    <div className="app-container">
      <nav>
        {/* NavLink 自动处理 active 状态 */}
        <NavLink to="/" end>首页</NavLink>
        <NavLink to="/search">搜索</NavLink>
      </nav>
      <main className="content">
        {/* 这里非常关键！子路由（Home 或 Search）会在这里渲染 */}
        <Outlet /> 
      </main>
    </div>
  );
}
