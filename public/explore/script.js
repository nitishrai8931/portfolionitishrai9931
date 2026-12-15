const view=new URLSearchParams(location.search).get('view')
location.replace('/?view='+(['contact','education'].includes(view)?view:'skills'))
