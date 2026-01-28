function calculateFees() {
    const monthlyRate = 275;
    const examRate = 575;
    const yearChangeRate = 1250;
    const totalSessionFee = 10150;

    const paidMonthsInput = document.getElementById('paidMonths');
    const paidMonthsValue = paidMonthsInput.value;
    const paidMonths = parseInt(paidMonthsValue) || 0;
    const paidExams = parseInt(document.getElementById('paidExams').value);
    const isYearChangePaid = document.getElementById('yearChangePaid').checked;

    // Simple validation check
    if (paidMonthsValue === "" || paidMonths < 0) {
        alert("অনুগ্রহ করে কত মাসের বেতন দিয়েছেন তা সঠিকভাবে লিখুন।");
        return;
    }

    if (paidMonths > 24) {
        alert("সেশন সর্বোচ্চ ২৪ মাসের হতে পারে।");
        paidMonthsInput.value = 24;
        return;
    }

    // Calculation Logic
    let totalPaid = (paidMonths * monthlyRate) + (paidExams * examRate);
    if (isYearChangePaid) totalPaid += yearChangeRate;

    let totalDue = totalSessionFee - totalPaid;
    if (totalDue < 0) totalDue = 0;

    // UI Updates
    const resultArea = document.getElementById('resultArea');
    const congratsBox = document.getElementById('congratsBox');
    const statusMessage = document.getElementById('statusMessage');

    resultArea.classList.remove('hidden');
    document.getElementById('totalPaid').innerText = totalPaid.toLocaleString() + " ৳";
    document.getElementById('totalDue').innerText = totalDue.toLocaleString() + " ৳";

    // Status Details
    let monthsLeft = 24 - paidMonths;
    let examsLeft = 4 - paidExams;
    
    let message = `আপনার এখনও <span class="font-bold text-red-600">${monthsLeft}</span> মাসের বেতন, <span class="font-bold text-red-600">${examsLeft}</span>টি পরীক্ষার ফি`;
    
    if (!isYearChangePaid) {
        message += ` এবং <span class="font-bold text-red-600">ইয়ার চেঞ্জ ফি</span> বাকি আছে।`;
    } else {
        message += ` বাকি আছে।`;
    }

    // Congratulations logic
    if (totalDue <= 0 && isYearChangePaid && paidMonths >= 24 && paidExams >= 4) {
        congratsBox.classList.remove('hidden');
        statusMessage.innerHTML = "আপনার এই সেশনের সকল পাওনা পরিশোধিত।";
    } else {
        congratsBox.classList.add('hidden');
        statusMessage.innerHTML = message;
    }

    // Year Change Notification Check
    if (!isYearChangePaid && totalDue > 0) {
        // Non-intrusive way to remind about year change
        statusMessage.innerHTML += "<br><span class='text-orange-500 font-bold mt-2 inline-block'>[ইয়ার চেঞ্জ ফি অপশনটি চেক করা হয়নি]</span>";
    }

    // Auto Scroll
    resultArea.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}