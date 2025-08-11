
document.getElementById('join_group').addEventListener('click', function () {
    const groupName = document.getElementById('group_name').value;
    const groupPassword = document.getElementById('group_password').value;
    // alert(`Group Name: ${groupName}\nPassword: ${groupPassword}`);
// send group name and password to server using POST and return the respons to json and display it 
    fetch('/api/group', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ groupName, groupPassword })
    })
        .then(response => response.json())
        .then(data => {
            alert(data.message);
        })
        .catch(error => {
            alert('Error: ' + error);
        });
});



