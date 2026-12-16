export const categories = ['All','Linux','Backend','Frontend','Programming','Databases','AI','Tools & Cloud'] as const
type Category = Exclude<typeof categories[number],'All'>
export const skills: [string, Category, string, string, string][] = [
 ['Linux / RHEL','Linux','redhat','#c62b24','I manage services, storage and access with systemd, LVM and SELinux.'],
 ['Python','Programming','python','#326994','I write scripts to automate repetitive file and system tasks.'],
 ['JavaScript','Frontend','javascript','#e8b619','I use browser events to build interactive interfaces.'],
 ['Node.js','Backend','nodedotjs','#498440','I build HTTP services and handle asynchronous requests.'],
 ['React','Frontend','react','#0087ad','I build reusable components and manage interface state.'],
 ['PostgreSQL','Databases','postgresql','#335f82','I model relational data and write SQL queries across tables.'],
 ['Bash','Programming','gnubash','#324339','I combine shell commands to automate Linux workflows.'],
 ['Express','Backend','express','#252e27','I organise REST API routes, middleware and error handling.'],
 ['TypeScript','Frontend','typescript','#2968aa','I use types to catch mistakes in component props and API data.'],
 ['MongoDB','Databases','mongodb','#277944','I store and query application data as documents.'],
 ['AI agents','AI','','#65538f','I’m exploring how AI agents can coordinate tasks across tools.'],
 ['Git','Tools & Cloud','git','#cd462f','I track changes and work on features in separate branches.'],
 ['GitHub','Tools & Cloud','github','#24292f','I share projects and review changes through pull requests.'],
 ['Docker','Tools & Cloud','docker','#136fbe','I’m learning to package applications in containers.'],
 ['Postman','Tools & Cloud','postman','#e75927','I test API endpoints, headers and response codes.'],
 ['VMware','Tools & Cloud','vmware','#425969','I run virtual Linux machines for administration practice.'],
 ['Redis','Databases','redis','#b33329','I cache frequently requested application data.'],
 ['Apache','Linux','apache','#a33450','I configure web services and manage access on Linux.'],
 ['SSH','Linux','','#42665f','I manage remote access using keys, user permissions and firewall rules.'],
 ['NFS','Linux','','#346276','I share directories between Linux hosts and configure persistent mounts.'],
 ['HTML5','Frontend','html5','#d84924','I structure pages with semantic elements.'],
 ['CSS','Frontend','css3','#265eaa','I design responsive layouts and motion for different screens.'],
 ['Tailwind','Frontend','tailwindcss','#087c93','I use utility classes for consistent spacing and responsive styles.']
]
