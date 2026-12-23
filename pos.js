(function () {
            var ledger = [{ name: 'Sample Vitamin C Tablets', qty: 2, price: 45 }];

            function syncTable() {
                var body = document.getElementById('posBillBody');
                var sum = 0;
                while (body.firstChild) {
                    body.removeChild(body.firstChild);
                }
                ledger.forEach(function (row) {
                    var lineTotal = row.qty * row.price;
                    sum += lineTotal;

                    var tr = document.createElement('tr');
                    tr.style.borderBottom = '1px solid var(--line)';

                    var tdName = document.createElement('td');
                    tdName.style.padding = '0.5rem';
                    tdName.textContent = row.name;

                    var tdQty = document.createElement('td');
                    tdQty.style.padding = '0.5rem';
                    tdQty.textContent = String(row.qty);

                    var tdRate = document.createElement('td');
                    tdRate.style.padding = '0.5rem';
                    tdRate.textContent = '₹' + row.price;

                    var tdSub = document.createElement('td');
                    tdSub.style.padding = '0.5rem';
                    tdSub.style.textAlign = 'right';
                    tdSub.textContent = '₹' + lineTotal.toLocaleString('en-IN', {maximumFractionDigits:2});

                    tr.appendChild(tdName);
                    tr.appendChild(tdQty);
                    tr.appendChild(tdRate);
                    tr.appendChild(tdSub);
                    body.appendChild(tr);
                });
                document.getElementById('posGrandTotal').textContent = '₹' + sum.toLocaleString('en-IN', {maximumFractionDigits:2});
            }

            window.addPosItem = function () {
                var item = document.getElementById('posItemName').value.trim();
                var qty = Number(document.getElementById('posItemQty').value);
                var price = parseFloat(document.getElementById('posItemPrice').value) || 0;
                if (!item || !Number.isFinite(price) || price <= 0 || !Number.isInteger(qty) || qty <= 0 || qty > 100000) {
                    alert('Please enter a valid item name and rate.');
                    return;
                }
                ledger.push({ name: item, qty: qty, price: price });
                document.getElementById('posItemName').value = '';
                document.getElementById('posItemPrice').value = '';
                syncTable();
            };

            window.clearPosBill = function () {
                ledger = [];
                syncTable();
            };
        })();