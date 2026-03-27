// 领用弹窗
let currentMaterialId = null;

function setClaimMaterial(id, name, stock) {
    currentMaterialId = id;
    document.getElementById('modalMaterialName').textContent = `领取：${name}`;
    document.getElementById('modalMaterialId').value = id;
    document.getElementById('modalMaxStock').textContent = stock;
    document.getElementById('modalAmount').max = stock;
}

// 表单提交处理（动态设置 action）
document.addEventListener('DOMContentLoaded', function() {
    const claimForm = document.getElementById('claimForm');
    if (claimForm) {
        claimForm.addEventListener('submit', function(e) {
            if (currentMaterialId) {
                this.action = `/claim/${currentMaterialId}`;
            }
        });
    }

    // 聊天功能
    const chatBox = document.getElementById('chat-box');
    const chatForm = document.getElementById('chatForm');
    const messageInput = document.getElementById('messageInput');

    if (chatBox && chatForm) {
        // 发送消息
        chatForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const msg = messageInput.value.trim();
            if (!msg) return;

            fetch('/send_message', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: `message=${encodeURIComponent(msg)}`
            }).then(() => {
                messageInput.value = '';
                loadMessages();
            });
        });

        // 加载消息（每2秒刷新）
        function loadMessages() {
            fetch('/get_messages')
                .then(res => res.json())
                .then(messages => {
                    chatBox.innerHTML = '';
                    messages.forEach(m => {
                        const div = document.createElement('div');
                        div.className = 'mb-3';
                        div.innerHTML = `
                            <strong>${m.name} ${m.is_admin ? '<span class="badge bg-warning">[管理员]</span>' : ''}</strong>
                            <span class="text-muted ms-2">${m.time}</span>
                            <div class="mt-1">${m.message}</div>
                        `;
                        chatBox.appendChild(div);
                    });
                    chatBox.scrollTop = chatBox.scrollHeight;
                });
        }

        // 启动轮询
        loadMessages();
        setInterval(loadMessages, 2000);
    }
});