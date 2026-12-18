'use strict';

'require view';

return view.extend({
    render: function() {
        return E('div', { 'class': 'cbi-map' }, [
            E('h2', {}, _('Hello LuCI')),
            E('p', {}, _('This is my first LuCI application!'))
        ]);
    }
});
