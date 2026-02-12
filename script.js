document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('bookingForm');
    const checkIn = document.getElementById('checkIn');
    const checkOut = document.getElementById('checkOut');
    const roomType = document.getElementById('roomType');
    const priceSummary = document.getElementById('priceSummary');
    const totalAmount = document.getElementById('totalAmount');
    const nightCount = document.getElementById('nightCount');
    const modal = document.getElementById('customModal');

    // Restrict past dates for check-in
    const today = new Date().toISOString().split('T')[0];
    checkIn.min = today;

    // Logic: Ensure check-out is always after check-in
    checkIn.addEventListener('change', () => {
        checkOut.min = checkIn.value;
        if (checkOut.value && checkOut.value <= checkIn.value) {
            checkOut.value = '';
        }
        updatePricing();
    });

    [checkOut, roomType].forEach(el => el.addEventListener('change', updatePricing));

    function updatePricing() {
        const date1 = new Date(checkIn.value);
        const date2 = new Date(checkOut.value);
        const pricePerNight = parseInt(roomType.value);

        if (checkIn.value && checkOut.value && roomType.value && date2 > date1) {
            const diffTime = Math.abs(date2 - date1);
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            
            const total = diffDays * pricePerNight;
            
            // Format to Indian Rupee (en-IN)
            totalAmount.innerText = total.toLocaleString('en-IN');
            nightCount.innerText = `Stay duration: ${diffDays} night(s)`;
            
            // Show the pricing sidebar
            priceSummary.classList.remove('hidden', 'opacity-0', 'translate-y-4');
            priceSummary.classList.add('opacity-100', 'translate-y-0');
        } else {
            priceSummary.classList.add('hidden', 'opacity-0', 'translate-y-4');
        }
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const roomName = roomType.options[roomType.selectedIndex].text.split(' (')[0];
        const finalMsg = `Your reservation for ${roomName} is confirmed. Total amount: ₹${totalAmount.innerText}.`;
        
        document.getElementById('modalMsg').innerText = finalMsg;
        modal.classList.add('modal-active');
    });

    window.closeModal = () => {
        modal.classList.remove('modal-active');
        form.reset();
        priceSummary.classList.add('hidden');
    };
});