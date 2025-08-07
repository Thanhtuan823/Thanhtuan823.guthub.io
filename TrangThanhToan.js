
    const paymentOptions = document.querySelectorAll('input[name="payment"]');
    const cardDetails = document.getElementById('card-details');

    paymentOptions.forEach(option => {
      option.addEventListener('change', () => {
        if (option.value === 'card') {
          cardDetails.style.display = 'block';
        } else {
          cardDetails.style.display = 'none';
        }
      });
    });

    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    const toast = document.getElementById("toast");

    function showToast(message) {
      toast.textContent = message;
      toast.classList.add('show');
      setTimeout(() => {
        toast.classList.remove('show');
      }, 3000);
    }

    document.getElementById("orderForm").addEventListener("submit", e => {
      e.preventDefault();

      if (wishlist.length === 0) {
        alert("Your cart is empty. Please add products before placing an order.");
        return;
      }

      const fullName = document.getElementById("fullName").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const email = document.getElementById("email").value.trim();
      const address = document.getElementById("address").value.trim();
      const payment = document.querySelector('input[name="payment"]:checked').value;

      if (payment === 'card') {
        const cardNumber = document.getElementById("cardNumber").value.trim();
        const expiryDate = document.getElementById("expiryDate").value.trim();
        const cvv = document.getElementById("cvv").value.trim();

        if (!/^\d{16}$/.test(cardNumber)) {
          alert("Invalid card number. Please enter 16 digits.");
          return;
        }
        if (!/(0[1-9]|1[0-2])\/?([0-9]{2})/.test(expiryDate)) {
          alert("Invalid expiry date. Please enter in MM/YY format.");
          return;
        }
        if (!/^\d{3}$/.test(cvv)) {
          alert("Invalid CVV. Please enter 3 digits.");
          return;
        }
      }

      const orderSummary = wishlist.map((item, idx) => `${idx + 1}. ${item.name} x${item.quantity} - ${(item.price).toLocaleString('vi-VN')}₫`).join('\n');
      const totalAmount = wishlist.reduce((sum, item) => sum + item.price, 0);

      const orderData = {
        customer: { fullName, phone, email, address, payment, cardNumber, expiryDate, cvv },
        wishlist,
        totalAmount,
        orderDate: new Date().toISOString()
      };
      localStorage.setItem("lastOrder", JSON.stringify(orderData));

      const confirmMessage =
        `Thank you for your order!\n\n` +
        `Name: ${fullName}\n` +
        `Phone: ${phone}\n` +
        (email ? `Email: ${email}\n` : "") +
        `Address: ${address}\n` +
        `Payment Method: ${payment === 'card' ? 'Pay by Card' : 'Cash on Delivery'}\n\n` +
        `Your order:\n${orderSummary}\n\n` +
        `Total Amount: ${totalAmount.toLocaleString('vi-VN')}₫\n\n` +
        `We will contact you soon!`;
      alert(confirmMessage);
      showToast("Order placed successfully!");

      document.getElementById("orderForm").reset();
    });

    function goBack() {
      window.history.back();;
    }