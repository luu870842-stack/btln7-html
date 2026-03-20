function toBinary(x, n) {
    let mask = (1 << n) - 1;
    x = x & mask;
    return x.toString(2).padStart(n, '0');
}

function runBooth() {
    let n = parseInt(document.getElementById("bits").value);
    let M = parseInt(document.getElementById("M").value);
    let Q = parseInt(document.getElementById("Q").value);

    let A = 0;
    let Q_1 = 0;
    let count = n;
    let mask = (1 << n) - 1;

    let table = document.getElementById("table");

    // reset bảng
    table.innerHTML = `
        <tr>
            <th>Step</th>
            <th>A</th>
            <th>Q</th>
            <th>Q-1</th>
            <th>Count</th>
            <th>Action</th>
        </tr>
    `;

    function addRow(step, action) {
        let row = `
        <tr>
            <td>${step}</td>
            <td>${toBinary(A, n)}</td>
            <td>${toBinary(Q, n)}</td>
            <td>${Q_1}</td>
            <td>${count}</td>
            <td>${action}</td>
        </tr>`;
        table.innerHTML += row;
    }

    addRow(0, "Initial");

    for (let step = 1; step <= n; step++) {
        let Q0 = Q & 1;
        let action = "";

        if (Q0 === 1 && Q_1 === 0) {
            A = (A - M) & mask;
            action = "A = A - M";
        } else if (Q0 === 0 && Q_1 === 1) {
            A = (A + M) & mask;
            action = "A = A + M";
        } else {
            action = "No Operation";
        }

        addRow(step, action);

        // dịch phải số học
        let signA = (A >> (n - 1)) & 1;
        let new_Q_1 = Q & 1;

        Q = (Q >> 1) | ((A & 1) << (n - 1));
        A = (A >> 1) | (signA << (n - 1));

        Q_1 = new_Q_1;

        A &= mask;
        Q &= mask;

        count--;

        addRow(step, "Shift Right");
    }

    let result = (A << n) | Q;

    // chuyển sang số có dấu
    if (result & (1 << (2*n - 1))) {
        result -= (1 << (2*n));
    }

    document.getElementById("result").innerHTML =
        "Kết quả: " + result + " (nhị phân: " +
        result.toString(2) + ")";
}