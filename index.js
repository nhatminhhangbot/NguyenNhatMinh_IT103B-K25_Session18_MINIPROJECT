let contacts = [
    { id: 1, name: "Nguyễn Văn An", phone: "0901234567", email: "nguyenvanan@email.com" },
    { id: 2, name: "Trần Thị Bình", phone: "0912345678", email: "tranthibinh@email.com" },
    { id: 3, name: "Lê Văn Cường", phone: "0923456789", email: "levancuong@email.com" },
    { id: 4, name: "Phạm Thị Dung", phone: "0934567890", email: "phamthidung@email.com" },
    { id: 5, name: "Hoàng Văn Em", phone: "0945678901", email: "hoangvanem@email.com" }
];
let editId = null;
let contactTable = document.querySelector('.contact-table');
let contactTbody = contactTable.querySelector('tbody');
if(!contactTbody) {
    document.querySelector('.contact-table').innerHTML += '<tbody id="contact-tbody"></tbody>';
    contactTbody = document.getElementById('contact-tbody');
}
function renderContacts() {
    contactTbody.innerHTML = ""; 
    for(let i = 0; i < contacts.length; i++) {
        let contact = contacts[i];
        contactTbody.innerHTML += `
            <tr>
                <td>${i + 1}</td>
                <td>${contact.name}</td>
                <td>${contact.phone}</td>
                <td>${contact.email}</td>
                <td>
                    <div class="action-buttons">
                        <button class="btn-edit" onclick="editContact(${contact.id})">Sửa</button>
                        <button class="btn-delete" onclick="deleteContact(${contact.id})">Xóa</button>
                    </div>
                </td>
            </tr>
        `;
    }
}
const contactForm = document.getElementById('contact-form');
if(contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const name = document.getElementById('contact-name').value.trim();
        const phone = document.getElementById('contact-phone').value.trim();
        const email = document.getElementById('contact-email').value.trim();
        if(name.length < 2) {
            alert("Họ tên phải có ít nhất 2 ký tự!");
            return;
        }
        if(editId === null) {
            let newContact = {
                id: Date.now(),
                name: name,
                phone: phone,
                email: email
            };
            contacts.push(newContact);
            alert("Thêm liên hệ thành công!");
        }
        contactForm.reset(); 
        renderContacts();    
    });
}
renderContacts();