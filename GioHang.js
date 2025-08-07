
    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    const tbody = document.querySelector("#wishlist-table tbody");
    const clearBtn = document.getElementById("clear-wishlist");
    const payment = document.getElementById("payment");
    const goShoppingBtn = document.getElementById("go-shopping");

    function renderWishlist() {
      tbody.innerHTML = "";
      let totalAmount = 0; // Khởi tạo tổng thành tiền

      if (wishlist.length === 0) {
        const row = document.createElement("tr");
        row.innerHTML = `<td colspan="6" style="color:#767676; text-align:center; padding:20px;">Your cart is empty. Please add products before placing an order</td>`;
        tbody.appendChild(row);
        clearBtn.disabled = true;
        return;
      }

      clearBtn.disabled = false;

      wishlist.forEach((item, index) => {
        const row = document.createElement("tr");
        const itemTotal = item.price * item.quantity; // Tính tổng cho từng sản phẩm
        totalAmount += itemTotal; // Cộng vào tổng thành tiền
        row.innerHTML = `
          <td>${index + 1}</td>
          <td style="text-align:left;">${escapeHtml(item.name)}</td>
          <td>
            <input type="number" min="1" max="10" value="${item.quantity}" class="quantity-input" data-index="${index}">
          </td>
          <td>${item.price.toLocaleString('vi-VN')}₫</td>
          <td class="item-total" data-index="${index}">${itemTotal.toLocaleString('vi-VN')}₫</td>
          <td><button class="btn remove-btn" data-index="${index}">Xóa</button></td>
        `;
        tbody.appendChild(row);
      });

      // Cập nhật tổng thành tiền
      updateTotalAmount();

      // Thêm sự kiện xoá từng sản phẩm
      document.querySelectorAll(".remove-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const index = parseInt(btn.getAttribute("data-index"));
          wishlist.splice(index, 1);
          localStorage.setItem("wishlist", JSON.stringify(wishlist));
          renderWishlist();
        });
      });

      // Thêm sự kiện thay đổi số lượng
      document.querySelectorAll(".quantity-input").forEach(input => {
        input.addEventListener("change", () => {
          const index = parseInt(input.getAttribute("data-index"));
          const newQuantity = Math.max(1, Math.min(10, parseInt(input.value))); // Giới hạn từ 1 đến 10
          wishlist[index].quantity = newQuantity;
          localStorage.setItem("wishlist", JSON.stringify(wishlist));
          renderWishlist();
        });
      });
    }

    function updateTotalAmount() {
      let totalAmount = 0;
      wishlist.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        totalAmount += itemTotal;
        document.querySelector(`.item-total[data-index="${index}"]`).innerHTML = itemTotal.toLocaleString('vi-VN') + '₫';
      });
      document.getElementById("total-amount").innerHTML = totalAmount.toLocaleString('vi-VN') + '₫';
    }

    function escapeHtml(text) {
      const map = {
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
      };
      return text.replace(/[&<>"']/g, m => map[m]);
    }

    clearBtn.addEventListener("click", () => {
      if (confirm("Bạn có chắc muốn xoá tất cả sản phẩm yêu thích?")) {
        localStorage.removeItem("wishlist");
        wishlist = [];
        renderWishlist();
      }
    });

    payment.addEventListener("click", () => {
      window.location.href = "TrangThanhToan.html"; 
    });

    goShoppingBtn.addEventListener("click", () => {
      window.location.href = "TrangSanPham.html"; 
    });

    renderWishlist();