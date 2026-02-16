document.addEventListener('DOMContentLoaded', function () {
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const addressInput = document.getElementById('address');
    const editNameButton = document.getElementById('edit-name');
    const editAddressButton = document.getElementById('edit-address');
    const saveChangesButton = document.getElementById('save-changes');
    const profileForm = document.getElementById('profile-form');

    // Enable editing for name
    editNameButton.addEventListener('click', () => {
        nameInput.removeAttribute('readonly');
        nameInput.focus();
        saveChangesButton.style.display = 'block';
    });

    // Enable editing for address
    editAddressButton.addEventListener('click', () => {
        addressInput.removeAttribute('readonly');
        addressInput.focus();
        saveChangesButton.style.display = 'block';
    });

    // Save changes
    profileForm.addEventListener('submit', function (event) {
        event.preventDefault();
        nameInput.setAttribute('readonly', true);
        addressInput.setAttribute('readonly', true);
        saveChangesButton.style.display = 'none';

        // Simulate saving changes to the backend
        const updatedData = {
            name: nameInput.value,
            address: addressInput.value
        };
        console.log('Updated Profile:', updatedData);
        alert('Profile updated successfully!');
    });

    // Load order history (simulated data)
    const orderHistory = [
        { id: 1, date: '2024-10-01', total: 499.99, status: 'Delivered' },
        { id: 2, date: '2024-10-15', total: 299.99, status: 'Processing' },
    ];

    const orderTable = document.getElementById('order-table').getElementsByTagName('tbody')[0];
    orderHistory.forEach(order => {
        const row = orderTable.insertRow();
        row.insertCell().textContent = order.id;
        row.insertCell().textContent = order.date;
        row.insertCell().textContent = `$${order.total}`;
        row.insertCell().textContent = order.status;
    });
});
