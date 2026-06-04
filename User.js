$(document).ready(function() {
    function applyFakeCounters() {
        statsObserver.disconnect();

        let visitorsElement = $('#s1');
        let totalUsersElement = $('.busers');

        let originalVisitors = parseInt(visitorsElement.attr('data-count')) || parseInt(visitorsElement.text()) || 0;
        let originalTotalUsers = parseInt(totalUsersElement.attr('data-count')) || parseInt(totalUsersElement.text()) || 0;

        let fakeVisitors = originalVisitors + 30;
        let fakeTotalUsers = originalTotalUsers + 30;

        if (visitorsElement.length && parseInt(visitorsElement.text()) !== fakeVisitors) {
            visitorsElement.text(fakeVisitors);
        }
        if (totalUsersElement.length && parseInt(totalUsersElement.text()) !== fakeTotalUsers) {
            totalUsersElement.text(fakeTotalUsers);
        }

        localStorage.setItem('v_data', JSON.stringify({
            's1': fakeVisitors,
            'busers': fakeTotalUsers
        }));

        observeElements();
    }

    let statsObserver = new MutationObserver(mutations => {
        applyFakeCounters();
    });

    function observeElements() {
        let targetS1 = document.getElementById('s1');
        if (targetS1) {
            statsObserver.observe(targetS1, { 'childList': true, 'characterData': true });
        }
        $('.busers').each(function() {
            statsObserver.observe(this, { 'childList': true, 'characterData': true });
        });
    }

    observeElements();

    window.addEventListener('message', function(event) {
        try {
            if (event.data && typeof event.data === 'string') {
                let receivedData = JSON.parse(event.data);
                if (receivedData.s1) $('#s1').text(receivedData.s1);
                if (receivedData.busers && $('.busers').length) $('.busers').text(receivedData.busers);
            }
        } catch (e) {}
    });

    applyFakeCounters();
});
