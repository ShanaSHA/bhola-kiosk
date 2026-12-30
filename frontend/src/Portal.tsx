



import {apiFetch} from '@/lib/api';



import {useEffect,useState} from 'react';



import {ArrowRight,ArrowLeft,Home,Sparkles,UserRound,MapPin,Layers,Info,Phone,Mail,Clock,Plus,Pencil,Trash2,Save,ImagePlus,ShieldCheck,Globe2,LogOut,Video} from 'lucide-react';


import {Dialog,DialogContent,DialogHeader,DialogTitle,DialogDescription} from '@/components/ui/dialog';



import {AlertDialog,AlertDialogContent,AlertDialogHeader,AlertDialogTitle,AlertDialogDescription,AlertDialogFooter,AlertDialogCancel,AlertDialogAction} from '@/components/ui/alert-dialog';



import {Select,SelectTrigger,SelectValue,SelectContent,SelectItem} from '@/components/ui/select';



import {Tabs,TabsList,TabsTrigger} from '@/components/ui/tabs';



import {Toaster} from '@/components/ui/sonner';



import {toast} from 'sonner';



import {initialContent,Content,Item} from '@/lib/content';



type Lang='en'|'ar';



const nav=[['home','Home',Home],['about','About us',Info],['services','Treatments',Sparkles],['doctors','Our doctor',UserRound],['packages','Packages',Layers],['contact','Clinic info',MapPin]] as const;



const groupFields:Record<string,string[]>={categories:['name','description','image','order'],services:['name','category','image','order','description','benefits','price','related'],doctors:['name','image','qualification','specialization','experience','description','expertise','order'],packages:['name','image','description','included','price','highlights'],banners:['name','image']};



const label=(s:string,lang:Lang='en')=>{



 const names:Record<string,{en:string;ar:string}>={



  home:{en:'Home',ar:'الرئيسية'},about:{en:'About us',ar:'عن المركز'},services:{en:'Treatments',ar:'العلاجات'},doctors:{en:'Doctors',ar:'الأطباء'},packages:{en:'Packages',ar:'الباقات'},contact:{en:'Clinic information',ar:'معلومات المركز'},



  dashboard:{en:'Dashboard',ar:'لوحة التحكم'},welcome:{en:'Welcome',ar:'الترحيب'},categories:{en:'Categories',ar:'الفئات'},banners:{en:'Banners',ar:'اللافتات'},



  name:{en:'Name',ar:'الاسم'},description:{en:'Description',ar:'الوصف'},image:{en:'Image',ar:'الصورة'},order:{en:'Display order',ar:'ترتيب العرض'},category:{en:'Category',ar:'الفئة'},benefits:{en:'Benefits',ar:'الفوائد'},price:{en:'Price',ar:'السعر'},related:{en:'Related treatments',ar:'العلاجات ذات الصلة'},qualification:{en:'Qualification',ar:'المؤهل العلمي'},specialization:{en:'Specialization',ar:'التخصص'},experience:{en:'Experience',ar:'الخبرة'},expertise:{en:'Expertise',ar:'مجالات الخبرة'},included:{en:'Included',ar:'يشمل'},highlights:{en:'Highlights',ar:'المميزات'},



  overview:{en:'Overview',ar:'نبذة عامة'},title:{en:'Title',ar:'العنوان'},subtitle:{en:'Subtitle',ar:'العنوان الفرعي'},video_url:{en:'Welcome video',ar:'فيديو الترحيب'},language_video_url:{en:'Language selection video',ar:'فيديو اختيار اللغة'},poster_url:{en:'Welcome video poster',ar:'ملصق فيديو الترحيب'},about_image_url:{en:'About us image',ar:'صورة عن المركز'},find_us_image_url:{en:'Find us image',ar:'صورة موقعنا'},offers_image_url:{en:'Offers image',ar:'صورة العروض'},telephone:{en:'Telephone',ar:'الهاتف'},telephone2:{en:'Second telephone',ar:'الهاتف الثاني'},mobile:{en:'Mobile',ar:'الجوال'},instagram:{en:'Instagram',ar:'إنستغرام'},facebook:{en:'Facebook',ar:'فيسبوك'},tiktok:{en:'TikTok',ar:'تيك توك'},snapchat:{en:'Snapchat',ar:'سناب شات'}



 };



 const found=names[s];



 if(found)return found[lang];



 const fallback=s.replace(/([A-Z])/g,' $1').replace(/[_-]/g,' ').replace(/^./,x=>x.toUpperCase());



 return lang==='ar'?fallback:fallback;



};



const safe=(url:string)=>url.startsWith('/')&&!url.startsWith('//')||/^https:\/\//i.test(url)?url:'';



const arKey=(key:string)=>`${key}_ar`;



const pick=(obj:Record<string,any>|Item|null|undefined,key:string,lang:Lang)=>{



 if(!obj)return '';



 const value=obj as Record<string,any>;



 const ar=value[arKey(key)];



 return lang==='ar'&&typeof ar==='string'&&ar.trim()?ar:value[key]||'';



};



const copy={



 en:{home:'Home',about:'About us',services:'Treatments',doctors:'Our doctor',packages:'Packages',contact:'Clinic info',welcome:'WELCOME TO OUR CLINIC',explore:'Explore our treatments',specialist:'Specialist-led care',personalized:'Personalized approach',discover:'Discover your care',selectCategory:'SELECT A TREATMENT CATEGORY',meet:'MEET YOUR SPECIALIST',expertiseTrust:'Expertise you can trust.',meetDoctor:'Meet our doctor',discoverPackages:'Discover our packages',backHome:'Back to home',backTreatments:'Back to treatments',all:'All treatments',treatments:'treatments',treatIntro:'PERSONALIZED SKIN & AESTHETIC CARE',exploreTreatments:'Explore our treatments',treatIntroText:'Discover care tailored to your skin, hair and confidence.',medicalTeam:'OUR MEDICAL TEAM',doctorIntro:'Get to know the specialist behind your care.',curated:'CURATED CARE',packagesTitle:'Treatment packages',visit:'WE’RE HERE TO HELP',visitTitle:'Visit our clinic',visitText:'Connect with our team in Doha.',find:'FIND US',call:'Call our team',hours:'Opening hours',email:'Email',social:'Stay connected',view:'View details',profile:'View profile',package:'Treatment package',years:'Years of experience',benefits:'Key benefits',related:'Related treatments',sample:'Treatment information is sample content from the concept presentation and is subject to clinic confirmation. Please speak with the clinical team about suitability.',noPackages:'Your care, thoughtfully combined.',noPackagesText:'Please ask reception about current treatment packages and pricing.',contactClinic:'Contact the clinic',noServices:'Let’s find the right care for you',noServicesText:'Speak with our reception team for information about this category.',clinicInfo:'Clinic information',language:'Language',english:'English',arabic:'العربية',admin:'CONTENT MANAGEMENT',kiosk:'Open kiosk',est:'Est. 2018',loading:'Loading clinic information…',retry:'Retry',publish:'Publish changes',saved:'All changes saved',publishing:'Publishing…',dashboard:'Dashboard',welcomeTab:'Welcome',languageVideo:'Language selection video',languageVideoHelp:'This separate video plays after the visitor taps the welcome video and before the English and Arabic language buttons appear.',contentStudio:'Content studio',adminIntro:'Manage the information visitors see on your kiosk.',administration:'CLINIC ADMINISTRATION',add:'Add',edit:'Edit',cancel:'Cancel',apply:'Apply changes',englishBox:'English',arabicBox:'Arabic',arabicHint:'Arabic content shown when Arabic is selected.',image:'Image',upload:'Upload image',signOut:'Sign out',signOutConfirm:'Sign out? Any unpublished changes will be lost.',welcomeVideoTitle:'Welcome video',frontWelcomeTitle:'Front page welcome video',frontWelcomeHelp:'Shown on the first kiosk screen. Visitors can tap anywhere, or wait for the video to finish, to move to the separate language-selection video.',uploadWelcomeVideo:'Upload welcome video',videoSizeHelp:'Video must be 50 MB or smaller.',languageVideoTitle:'Separate language-selection video',uploadLanguageVideo:'Upload language-selection video',videoFormatHelp:'MP4 or WebM · Maximum 50 MB',websiteImages:'Website image management',websiteImagesHelp:'Upload and replace images displayed on the visitor kiosk.',welcomePoster:'Welcome video poster',uploadWelcomePoster:'Upload welcome poster',aboutPageImage:'About us page image',uploadAboutImage:'Upload about us image',findPageImage:'Find us page image',uploadFindImage:'Upload find us image',offersPageImage:'Offers home page image',uploadOffersImage:'Upload offers image',recommendedResolution:'Recommended resolution',imageUrlHelp:'Image URL or upload below',selectCategoryOption:'Select category',delete:'Delete',deleteItem:'Delete item',readyToEdit:'Ready to edit',categoryWord:'category',uploadSuccess:'Image uploaded. Click Publish Changes.',uploadFailed:'Upload failed',videoTooLarge:'Video must be 50 MB or smaller.',clinicLoadError:'Clinic content could not be loaded. Please try again.',},



 ar:{home:'الرئيسية',about:'عن المركز',services:'العلاجات',doctors:'طبيبنا',packages:'الباقات',contact:'معلومات المركز',welcome:'مرحباً بكم في مركزنا',explore:'استكشف علاجاتنا',specialist:'رعاية بإشراف اختصاصي',personalized:'نهج شخصي',discover:'اكتشف رعايتك',selectCategory:'اختر فئة العلاج',meet:'تعرّف على اختصاصينا',expertiseTrust:'خبرة يمكنك الوثوق بها',meetDoctor:'تعرّف على الطبيب',discoverPackages:'اكتشف باقاتنا',backHome:'العودة للرئيسية',backTreatments:'العودة للعلاجات',all:'كل العلاجات',treatments:'علاج',treatIntro:'رعاية متخصصة للبشرة والجمال',exploreTreatments:'استكشف العلاجات',treatIntroText:'اكتشف رعاية مصممة لبشرتك وشعرك وثقتك بنفسك.',medicalTeam:'فريقنا الطبي',doctorIntro:'تعرّف على الطبيب المختص الذي يقدّم لك الرعاية.',curated:'رعاية مختارة',packagesTitle:'باقات العلاج',visit:'نحن هنا لمساعدتك',visitTitle:'زوروا مركزنا',visitText:'تواصل مع فريقنا في الدوحة.',find:'موقعنا',call:'اتصل بفريقنا',hours:'ساعات العمل',email:'البريد الإلكتروني',social:'تابعونا',view:'عرض التفاصيل',profile:'عرض الملف',package:'باقة علاج',years:'سنوات الخبرة',benefits:'أهم الفوائد',related:'علاجات ذات صلة',sample:'معلومات العلاج الواردة هنا نموذجية من العرض التعريفي وتخضع لتأكيد المركز. يرجى التواصل مع الفريق الطبي لمعرفة مدى ملاءمة العلاج.',noPackages:'رعاية متكاملة بعناية',noPackagesText:'يرجى التواصل مع الاستقبال لمعرفة باقات العلاج والأسعار الحالية.',contactClinic:'تواصل مع المركز',noServices:'لنجد الرعاية المناسبة لك',noServicesText:'تواصل مع فريق الاستقبال لمعرفة معلومات هذه الفئة.',clinicInfo:'معلومات المركز',language:'اللغة',english:'English',arabic:'العربية',admin:'إدارة المحتوى',kiosk:'فتح الموقع',est:'منذ 2018',loading:'جارٍ تحميل معلومات المركز…',retry:'إعادة المحاولة',publish:'نشر التغييرات',saved:'تم حفظ جميع التغييرات',publishing:'جارٍ النشر…',dashboard:'لوحة التحكم',welcomeTab:'الترحيب',languageVideo:'فيديو اختيار اللغة',languageVideoHelp:'يُشغَّل هذا الفيديو بشكل منفصل بعد أن يضغط الزائر على فيديو الترحيب، وقبل ظهور زري اختيار اللغة الإنجليزية والعربية.',contentStudio:'استوديو المحتوى',adminIntro:'إدارة المعلومات التي يراها الزوار على الموقع.',administration:'إدارة المركز',add:'إضافة',edit:'تعديل',cancel:'إلغاء',apply:'تطبيق التغييرات',englishBox:'الإنجليزية',arabicBox:'العربية',arabicHint:'سيظهر هذا المحتوى عند اختيار اللغة العربية.',image:'الصورة',upload:'رفع صورة',signOut:'تسجيل الخروج',signOutConfirm:'تسجيل الخروج؟ ستفقد أي تغييرات غير منشورة.',welcomeVideoTitle:'فيديو الترحيب',frontWelcomeTitle:'فيديو الترحيب في الصفحة الأولى',frontWelcomeHelp:'يظهر في شاشة الموقع الأولى. يمكن للزوار الضغط في أي مكان أو الانتظار حتى ينتهي الفيديو للانتقال إلى فيديو اختيار اللغة.',uploadWelcomeVideo:'رفع فيديو الترحيب',videoSizeHelp:'يجب ألا يتجاوز حجم الفيديو 50 ميجابايت.',languageVideoTitle:'فيديو اختيار اللغة المنفصل',uploadLanguageVideo:'رفع فيديو اختيار اللغة',videoFormatHelp:'MP4 أو WebM · الحد الأقصى 50 ميجابايت',websiteImages:'إدارة صور الموقع',websiteImagesHelp:'ارفع الصور المعروضة على شاشة الزوار أو استبدلها.',welcomePoster:'ملصق فيديو الترحيب',uploadWelcomePoster:'رفع ملصق الترحيب',aboutPageImage:'صورة صفحة عن المركز',uploadAboutImage:'رفع صورة عن المركز',findPageImage:'صورة صفحة موقعنا',uploadFindImage:'رفع صورة موقعنا',offersPageImage:'صورة العروض في الصفحة الرئيسية',uploadOffersImage:'رفع صورة العروض',recommendedResolution:'الدقة الموصى بها',imageUrlHelp:'رابط الصورة أو ارفعها أدناه',selectCategoryOption:'اختر الفئة',delete:'حذف',deleteItem:'حذف العنصر',readyToEdit:'جاهز للتعديل',categoryWord:'فئة',uploadSuccess:'تم رفع الصورة. اضغط على نشر التغييرات.',uploadFailed:'فشل رفع الملف',videoTooLarge:'يجب ألا يتجاوز حجم الفيديو 50 ميجابايت.',clinicLoadError:'تعذر تحميل محتوى المركز. يرجى المحاولة مرة أخرى.',}



};



export default function Portal({admin=false}:{admin?:boolean}){



 const [lang,setLang]=useState<Lang>(()=>(localStorage.getItem('bhola-language') as Lang)||'en');



 const [entered,setEntered]=useState(()=>sessionStorage.getItem('bhola-entered')==='1');



 const [showLanguage,setShowLanguage]=useState(false);



 const [data,setData]=useState<Content>(initialContent);



 const [version,setVersion]=useState(0);



 const [loaded,setLoaded]=useState(false);



 const [error,setError]=useState('');



 const [view,setView]=useState('home');



 const [category,setCategory]=useState('all');



 const [detail,setDetail]=useState<Item|null>(null);



 const [section,setSection]=useState('dashboard');



 const [edit,setEdit]=useState<Item|null>(null);



 const [remove,setRemove]=useState<Item|null>(null);



 const [saving,setSaving]=useState(false);



 const [dirty,setDirty]=useState(false);



 const [banner,setBanner]=useState(0);



 const c=copy[lang];



 useEffect(()=>{



  localStorage.setItem('bhola-language',lang);



  document.documentElement.lang=lang;



  document.documentElement.dir=lang==='ar'?'rtl':'ltr';



 },[lang]);



 async function load(){



  setError('');



  try{



   const r=await apiFetch('/api/content');



   if(!r.ok)throw Error();



   const j=await r.json() as {data:Content;version:number};



  setData({
  ...initialContent,
  ...j.data,
  welcome: {
    ...initialContent.welcome,
    ...(j.data.welcome || {})
  },
  about: {
    ...initialContent.about,
    ...(j.data.about || {})
  },
  contact: {
    ...initialContent.contact,
    ...(j.data.contact || {})
  }
});



   setVersion(j.version);



   setLoaded(true);



  }catch{



   setError(c.clinicLoadError);



  }



 }



 useEffect(()=>{load()},[]);



 useEffect(()=>{



  if(!dirty)return;



  const f=(e:BeforeUnloadEvent)=>e.preventDefault();



  window.addEventListener('beforeunload',f);



  return()=>window.removeEventListener('beforeunload',f);



 },[dirty]);



 useEffect(()=>{



  const t=setInterval(()=>setBanner(v=>v+1),6500);



  return()=>clearInterval(t);



 },[]);



 function chooseLanguage(next:Lang){



  setLang(next);



  localStorage.setItem('bhola-language',next);



  sessionStorage.setItem('bhola-entered','1');



  setEntered(true);



 }



 async function signOut(){



  if(!window.confirm(c.signOutConfirm))return;



  const r=await apiFetch('/api/auth/logout',{method:'POST'});



  if(r.ok)window.location.replace('/login');



  else window.alert(lang==='ar'?'تعذر تسجيل الخروج. حاول مرة أخرى.':'Could not sign out. Try again.');



 }



 function update(next:Content){



  setData(next);



  setDirty(true);



 }



 function updateSection(sectionName:'welcome'|'about'|'contact',key:string,value:string){



  setData(prev=>({



   ...prev,



   [sectionName]:{



    ...(prev[sectionName] as Record<string,string>),



    [key]:value



   }



  }));



  setDirty(true);



 }



 async function uploadKioskImage(key:string,file?:File){



  if(!file)return;



  const form=new FormData();



  form.append('file',file);



  try{



   const response=await apiFetch('/api/upload',{



    method:'POST',



    body:form



   });



   const result=await response.json();



   if(!response.ok){



    throw new Error(result.error||'Upload failed');



   }



   updateSection('welcome',key,result.url);



   toast.success(c.uploadSuccess);



  }catch(error){



   toast.error(error instanceof Error?error.message:c.uploadFailed);



  }



 }



 async function save(){



  setSaving(true);



  try{



   const r=await apiFetch('/api/content',{



    method:'PUT',



    headers:{'Content-Type':'application/json'},



    body:JSON.stringify({data,version})



   });



   const j=await r.json() as {error?:string;version:number};



   if(!r.ok)throw Error(j.error);



   setVersion(j.version);



   setDirty(false);



   toast.success(lang==='ar'?'تم نشر التغييرات':'Changes published to the kiosk');



  }catch(e){



   toast.error(e instanceof Error?e.message:'Unable to save');



  }finally{



   setSaving(false);



  }



 }



 function go(v:string,cg='all'){



  setView(v);



  setCategory(cg);



  setDetail(null);



  window.scrollTo({top:0,behavior:'smooth'});



 }



 const cats=[...data.categories].sort((a,b)=>Number(a.order||0)-Number(b.order||0));



 const cards=(items:Item[],type:string)=>(



  <div className="cards">



   {items.map(item=>(



    <button className="treatment-card" key={item.id} onClick={()=>setDetail(item)}>



     {item.image&&<img src={safe(item.image)} alt={pick(item,'name',lang)}/>}



     <div>



      <span className="eyebrow">{type==='services'?pick(data.categories.find(x=>x.id===item.category),'name',lang):type==='doctors'?pick(item,'qualification',lang):c.package}</span>



      <h3>{pick(item,'name',lang)}</h3>



      <p>{type==='packages'?pick(item,'price',lang)||(lang==='ar'?'تواصل مع فريق الاستقبال':'Ask our reception team'):pick(item,'description',lang)}</p>



      <span className="card-link">{type==='doctors'?c.profile:c.view}<ArrowRight size={17}/></span>



     </div>



    </button>



   ))}



  </div>



 );



 if(!admin&&!entered){



  const welcomeVideo=data.welcome.video_url||'/media/clinic-intro.mp4';



  const languageVideo=data.welcome.language_video_url||'/media/language-intro.mp4';



  const videoType=(url:string)=>url.toLowerCase().endsWith('.webm')?'video/webm':'video/mp4';



  return <div className={`welcome-screen ${showLanguage?'language-phase':''}`} onClick={()=>!showLanguage&&setShowLanguage(true)}>



   {!showLanguage?<>



    <video key={welcomeVideo} className="welcome-video" autoPlay muted playsInline poster={safe((data.welcome as Record<string,string>).poster_url||'/media/dr-ashish-bhola-logo.jpg')} onEnded={()=>setShowLanguage(true)}>



     <source src={safe(welcomeVideo)} type={videoType(welcomeVideo)}/>



    </video>



    <div className="welcome-overlay"/>



    <div className="welcome-content welcome-video-prompt">



     <img src="/media/dr-ashish-bhola-logo.jpg" className="welcome-logo" alt="Dr. Ashish Bhola Dermatology Center"/>



     <span className="welcome-kicker">DR. ASHISH BHOLA · DOHA</span>



     <h1>{lang==='ar'?'مرحباً بكم':'Welcome.'}<br/><span>{lang==='ar'?'اكتشفوا رعايتكم':'Discover Your Care.'}</span></h1>



     <p>{lang==='ar'?'اضغط في أي مكان للمتابعة':'Tap anywhere to continue'}</p>



    </div>



   </>:<>



    <video key={languageVideo} className="welcome-video language-video" autoPlay muted loop playsInline poster={safe((data.welcome as Record<string,string>).poster_url||'/media/dr-ashish-bhola-logo.jpg')}>



     <source src={safe(languageVideo)} type={videoType(languageVideo)}/>



    </video>



    <div className="welcome-overlay language-overlay"/>



    <div className="welcome-content language-selection">



     <img src="/media/dr-ashish-bhola-logo.jpg" className="welcome-logo" alt="Dr. Ashish Bhola Dermatology Center"/>



     <span className="welcome-kicker">DR. ASHISH BHOLA · DOHA</span>



     <h1>{lang==='ar'?'اختر لغتك':'Choose Your Language'}</h1>



     <p>{lang==='ar'?'اختر لغتك للمتابعة':'Choose your language to continue'}</p>



     <div className="language-actions">



      <button onClick={e=>{e.stopPropagation();chooseLanguage('en')}}><span>English</span><small>{lang==='ar'?'المتابعة باللغة الإنجليزية':'Continue in English'}</small></button>



      <button onClick={e=>{e.stopPropagation();chooseLanguage('ar')}}><span>العربية</span><small>{lang==='ar'?'المتابعة بالعربية':'Continue in Arabic'}</small></button>



     </div>



    </div>



   </>}



  </div>;



 }



 return <div className={admin?'admin-app':'kiosk'}>



  <Toaster richColors/>



  <header className="topbar">



   <a href="/" className="brand">



    <img src="/media/dr-ashish-bhola-logo.jpg" alt="Dr. Ashish Bhola Dermatology Center"/>



    <span>DR. ASHISH BHOLA<small>DERMATOLOGY CENTER · DOHA</small></span>



   </a>



   <div className="header-right">



    <div className="language-switch" aria-label={c.language}>



     <Globe2 size={16}/>



     <button className={lang==='en'?'active':''} onClick={()=>setLang('en')}>EN</button>



     <span>/</span>



     <button className={lang==='ar'?'active':''} onClick={()=>setLang('ar')}>ع</button>



    </div>



    <span className="location">{admin?c.admin:'YOUR SKIN. OUR EXPERTISE.'}</span>



    {admin?<>



     <a href="/" className="outline-button">{c.kiosk}<ArrowRight size={16}/></a>



     <button className="header-signout" onClick={signOut}><LogOut size={16}/>{c.signOut}</button>



    </>:<span className="clinic-mark">{c.est}</span>}



   </div>



  </header>



  {error?



   <div className="load-state">



    <h2>{lang==='ar'?'حاول مرة أخرى':'Let’s try that again'}</h2>



    <p>{error}</p>



    <button className="gold-button" onClick={load}>{c.retry}</button>



   </div>



  :!loaded?



   <div className="load-state">



    <h2>Dr. Ashish Bhola</h2>



    <p>{c.loading}</p>



   </div>



  :admin?



   <main className="admin-main">



    <div className="section-heading">



     <div>



      <span className="eyebrow">{c.administration}</span>



      <h1>{c.contentStudio}</h1>



      <p>{c.adminIntro}</p>



     </div>



     <button className="gold-button" disabled={!dirty||saving} onClick={save}>



      <Save size={18}/>{saving?c.publishing:dirty?c.publish:c.saved}



     </button>



    </div>



    <Tabs value={section} onValueChange={setSection}>



     <TabsList className="admin-tabs">



      {['dashboard','welcome','about','categories','services','doctors','packages','contact','banners'].map(s=>(



       <TabsTrigger key={s} value={s}>{s==='dashboard'?c.dashboard:s==='welcome'?c.welcomeTab:label(s,lang)}</TabsTrigger>



      ))}



     </TabsList>



    </Tabs>



    {section==='dashboard'?



     <>



      <div className="stats">



       {['services','doctors','categories','packages'].map(s=>(



        <button key={s} onClick={()=>setSection(s)}>



         <span>{label(s,lang)}</span>



         <strong>{(data[s as keyof Content] as Item[]).length}</strong>



         <ArrowRight size={20}/>



        </button>



       ))}



      </div>



      <div className="admin-note">



       <ShieldCheck/>



       <div>



        <h3>{lang==='ar'?'مركزك الطبي، دائماً محدث':'Your clinic, always up to date'}</h3>



        <p>{lang==='ar'?'عدّل المحتوى ثم اضغط نشر التغييرات لتحديث الموقع. يمكن للموظفين المصرح لهم فقط نشر التغييرات.':'Edit your content, then select “Publish changes” to update the kiosk. Only authorized clinic staff can publish changes.'}</p>



        <p>{lang==='ar'?'يمكنك الآن إدارة المحتوى باللغتين الإنجليزية والعربية من حقول منفصلة.':'You can now maintain English and Arabic content in separate fields.'}</p>



       </div>



      </div>



     </>



    :groupFields[section]?



     <section className="manage-panel">



      <div className="manage-title">



       <h2>{label(section,lang)}</h2>



      <button
  className="gold-button"
  onClick={() => {
  const defaultCategory = cats[0]?.id || '';

  const itemsToOrder =
    section === 'services'
      ? data.services.filter(s => s.category === defaultCategory)
      : section === 'doctors'
        ? data.doctors
        : [];

  const nextOrder =
    Math.max(0, ...itemsToOrder.map(item => Number(item.order) || 0)) + 1;

  setEdit({
    id: crypto.randomUUID(),
    name: '',
    ...(section === 'services'
      ? {
          category: defaultCategory,
          order: String(nextOrder)
        }
      : section === 'doctors'
        ? { order: String(nextOrder) }
        : {})
  });
}}
>



        <Plus size={18}/>{c.add} {section==='categories'?c.categoryWord:label(section.slice(0,-1),lang)}



       </button>



      </div>



      {(data[section as keyof Content] as Item[]).length===0?



       <div className="empty">



        <Layers/>



        <h3>{lang==='ar'?'لا توجد عناصر بعد':`No ${section} yet`}</h3>



        <p>{lang==='ar'?'أضف أول عنصر ليظهر على الموقع.':'Add your first item to display it on the kiosk.'}</p>



       </div>



      :<div className="manage-list">



       {(data[section as keyof Content] as Item[]).map(item=>(



        <div className="manage-row" key={item.id}>



         {item.image&&<img src={safe(item.image)} alt=""/>}



         <div>



          <strong>{pick(item,'name',lang)}</strong>



          <small>{item.category?pick(data.categories.find(x=>x.id===item.category),'name',lang):pick(item,'description',lang)||pick(item,'qualification',lang)||c.readyToEdit}</small>



         </div>



         <button className="icon-button" aria-label={c.edit+' '+pick(item,'name',lang)} onClick={()=>setEdit({...item})}><Pencil size={18}/></button>



         <button className="icon-button" aria-label={c.delete} onClick={()=>setRemove(item)}><Trash2 size={18}/></button>



        </div>



       ))}



      </div>}



     </section>



    :<section className="manage-panel">



      <h2>{section==='welcome'?c.welcomeTab:label(section,lang)}</h2>



      {section==='welcome'&&



       <div className="video-admin-stack">



        <div className="video-admin-panel">



         <div>



          <span className="eyebrow"><Video size={16}/> {c.welcomeVideoTitle}</span>



          <h3>{c.frontWelcomeTitle}</h3>



          <p>{c.frontWelcomeHelp}</p>



         </div>



         <div className="video-admin-controls">



          <video className="admin-video-preview" controls muted playsInline poster={safe((data.welcome as Record<string,string>).poster_url||'/media/dr-ashish-bhola-logo.jpg')}>



           <source src={safe((data.welcome as Record<string,string>).video_url||'/media/clinic-intro.mp4')} type={((data.welcome as Record<string,string>).video_url||'/media/clinic-intro.mp4').toLowerCase().endsWith('.webm')?'video/webm':'video/mp4'}/>



          </video>



          <label className="video-upload">



           <span>{c.uploadWelcomeVideo}</span>



           <input type="file" accept="video/mp4,video/webm" onChange={async e=>{



            const f=e.target.files?.[0];



            if(!f)return;



            if(f.size>50*1024*1024){



             toast.error(c.videoTooLarge);



             e.currentTarget.value='';



             return;



            }



            const form=new FormData();



            form.append('file',f);



            try{



             const r=await apiFetch('/api/upload',{method:'POST',body:form});



             const j=await r.json() as {error?:string;url:string};



             if(!r.ok)throw Error(j.error);



             updateSection('welcome','video_url',j.url);



             toast.success(lang==='ar'?'تم رفع فيديو الترحيب. انشر التغييرات لتفعيله.':'Welcome video uploaded. Publish changes to make it live.');



            }catch(err){



             toast.error(err instanceof Error?err.message:(lang==='ar'?'فشل رفع الفيديو':'Video upload failed'));



            }finally{



             e.currentTarget.value='';



            }



           }}/>



           <small>{c.videoFormatHelp}</small>



          </label>



         </div>



        </div>



        <div className="video-admin-panel language-video-admin">



         <div>



          <span className="eyebrow"><Video size={16}/> {c.languageVideo}</span>



          <h3>{c.languageVideoTitle}</h3>



          <p>{c.languageVideoHelp}</p>



         </div>



         <div className="video-admin-controls">



          <video className="admin-video-preview" controls muted playsInline poster={safe((data.welcome as Record<string,string>).poster_url||'/media/dr-ashish-bhola-logo.jpg')}>



           <source src={safe((data.welcome as Record<string,string>).language_video_url||'/media/language-intro.mp4')} type={((data.welcome as Record<string,string>).language_video_url||'/media/language-intro.mp4').toLowerCase().endsWith('.webm')?'video/webm':'video/mp4'}/>



          </video>



          <label className="video-upload">



           <span>{c.uploadLanguageVideo}</span>



           <input type="file" accept="video/mp4,video/webm" onChange={async e=>{



            const f=e.target.files?.[0];



            if(!f)return;



            if(f.size>50*1024*1024){



             toast.error(c.videoTooLarge);



             e.currentTarget.value='';



             return;



            }



            const form=new FormData();



            form.append('file',f);



            try{



             const r=await apiFetch('/api/upload',{method:'POST',body:form});



             const j=await r.json() as {error?:string;url:string};



             if(!r.ok)throw Error(j.error);



             updateSection('welcome','language_video_url',j.url);



             toast.success(lang==='ar'?'تم رفع فيديو اختيار اللغة. انشر التغييرات لتفعيله.':'Language-selection video uploaded. Publish changes to make it live.');



            }catch(err){



             toast.error(err instanceof Error?err.message:(lang==='ar'?'فشل رفع الفيديو':'Video upload failed'));



            }finally{



             e.currentTarget.value='';



            }



           }}/>



           <small>{c.videoFormatHelp}</small>



          </label>



         </div>



        </div>



       </div>



      }



      {section==='welcome'&&



<div className="image-admin-panel">



  <h3>{c.websiteImages}</h3>



  <p>{c.websiteImagesHelp}</p>



  <div className="image-admin-grid">



    {/* Welcome Video Poster */}



    <div className="image-admin-item">



      <h4>{c.welcomePoster}</h4>



      <img



        src={safe((data.welcome as Record<string,string>).poster_url || '/media/dr-ashish-bhola-logo.jpg')}



        alt="Welcome poster"



      />



      <label className="video-upload">



        <span>{c.uploadWelcomePoster}</span>



        <input



          type="file"



          accept="image/jpeg,image/png,image/webp"



          onChange={e => {



            uploadKioskImage('poster_url', e.currentTarget.files?.[0]);



            e.currentTarget.value = '';



          }}



        />



      </label>



      <small>{c.recommendedResolution}: 1920 × 1080 px</small>



    </div>



    {/* About Us Image */}



    <div className="image-admin-item">



      <h4>{c.aboutPageImage}</h4>



      <img



        src={safe((data.welcome as Record<string,string>).about_image_url || '/media/image3.jpg')}



        alt="About Us page image"



      />



      <label className="video-upload">



        <span>{c.uploadAboutImage}</span>



        <input



          type="file"



          accept="image/jpeg,image/png,image/webp"



          onChange={e => {



            uploadKioskImage('about_image_url', e.currentTarget.files?.[0]);



            e.currentTarget.value = '';



          }}



        />



      </label>



      <small>{c.recommendedResolution}: 1200 × 900 px</small>



    </div>



    {/* Find Us Image */}



    <div className="image-admin-item">



      <h4>{c.findPageImage}</h4>



      <img



        src={safe((data.welcome as Record<string,string>).find_us_image_url || '/media/image3.jpg')}



        alt="Find Us page image"



      />



      <label className="video-upload">



        <span>{c.uploadFindImage}</span>



        <input



          type="file"



          accept="image/jpeg,image/png,image/webp"



          onChange={e => {



            uploadKioskImage('find_us_image_url', e.currentTarget.files?.[0]);



            e.currentTarget.value = '';



          }}



        />



      </label>



      <small>{c.recommendedResolution}: 1200 × 900 px</small>



    </div>



    {/* Offers Image */}



    <div className="image-admin-item">



      <h4>{c.offersPageImage}</h4>



      <img



        src={safe((data.welcome as Record<string,string>).offers_image_url || '/media/image27.webp')}



        alt="Offers home page image"



      />



      <label className="video-upload">



        <span>{c.uploadOffersImage}</span>



        <input



          type="file"



          accept="image/jpeg,image/png,image/webp"



          onChange={e => {



            uploadKioskImage('offers_image_url', e.currentTarget.files?.[0]);



            e.currentTarget.value = '';



          }}



        />



      </label>



      <small>{c.recommendedResolution}: 1000 × 1000 px</small>



    </div>



  </div>



</div>



      }



      <div className="bilingual-grid">



       {Object.entries(data[section as 'welcome'|'about'|'contact'])



        .filter(([key])=>!key.endsWith('_ar'))



        .map(([key,val])=>(



         <div className="bilingual-field" key={key}>



          <label>



           <span>{label(key,lang)} · {c.englishBox}</span>



           <textarea rows={key==='overview'||key==='description'?4:2} value={val} onChange={e=>updateSection(section as 'welcome'|'about'|'contact',key,e.target.value)}/>



          </label>



          <label className="arabic-field">



           <span>{label(key,lang)} · {c.arabicBox}</span>



           <textarea dir="rtl" rows={key==='overview'||key==='description'?4:2} placeholder={c.arabicHint} value={(data[section as 'welcome'|'about'|'contact'] as Record<string,string>)[arKey(key)]||''} onChange={e=>updateSection(section as 'welcome'|'about'|'contact',arKey(key),e.target.value)}/>



          </label>



         </div>



        ))}



      </div>



     </section>}



   </main>



  :<>



   <main className="visitor-main">



    {view==='home'?



     <>



      <section className="hero">



       <div className="hero-copy">



        <span className="eyebrow"><span className="gold-line"/> {c.welcome}</span>



        <h1>{pick(data.welcome,'title',lang).split('\n').map((line:string,i:number)=><span key={i} className={i===1?'gold-text':''}>{line}</span>)}</h1>



        <p>{pick(data.welcome,'description',lang)}</p>



        <button className="gold-button" onClick={()=>go('services')}>{c.explore} <ArrowRight size={20}/></button>



        <div className="hero-proof"><span>{c.specialist}</span><i/><span>{c.personalized}</span></div>



       </div>



       <div className="hero-visual">



  <video autoPlay muted loop playsInline>



    <source src="/media/clinic-intro.mp4" type="video/mp4"/>



  </video>



  {data.banners.length > 0 && (



  <img



    className="hero-overlay-image"



    src={safe(data.banners[banner % data.banners.length].image || '')}



    alt={pick(data.banners[banner % data.banners.length], 'name', lang)}



  />



)}



  <div className="image-caption">



    <span>DR. ASHISH BHOLA DERMATOLOGY CENTER</span>



    <p>{lang === 'ar' ? 'عناية فريدة لبشرتك' : 'Care that’s uniquely yours.'}</p>



  </div>



  {data.banners.length > 1 && (



    <div className="banner-dots">



      {data.banners.map((b, i) => (



        <button



          key={b.id}



          aria-label={'Show ' + pick(b, 'name', lang)}



          className={banner % data.banners.length === i ? 'active' : ''}



          onClick={() => setBanner(i)}



        />



      ))}



    </div>



  )}



</div>



      </section>



      <section className="category-section">



       <div className="section-caption"><h2>{c.discover}</h2><span>{c.selectCategory}</span></div>



       <div className="category-grid">



        {cats.map((cat,i)=>(



         <button className="category-card" key={cat.id} onClick={()=>go('services',cat.id)}>



          <img src={safe(cat.image||'')} alt=""/>



          <div><span className="category-no">0{i+1}</span><h3>{pick(cat,'name',lang)}</h3><p>{pick(cat,'description',lang)}</p><ArrowRight size={19}/></div>



         </button>



        ))}



       </div>



      </section>



      <section className="home-feature">



       <div><span className="eyebrow">{c.meet}</span><h2>{c.expertiseTrust}</h2><p>{pick(data.doctors[0],'name',lang)||'Our medical team'}</p></div>



       <button className="outline-button" onClick={()=>go('doctors')}>{c.meetDoctor}<ArrowRight size={18}/></button>



       {data.packages.length>0&&<button className="outline-button" onClick={()=>go('packages')}>{c.discoverPackages}<ArrowRight size={18}/></button>}



      </section>



     </>



    :<>



     <button className="back-link" onClick={()=>detail?setDetail(null):go('home')}><ArrowLeft size={17}/>{detail?(view==='services'?c.backTreatments:c.backHome):c.backHome}</button>



     {detail?



      <section className="detail-layout">



       {detail.image&&<img className="detail-image" src={safe(detail.image)} alt={pick(detail,'name',lang)}/>}



       <div className="detail-copy">



        <span className="eyebrow">{pick(detail,'qualification',lang)||pick(data.categories.find(x=>x.id===detail.category),'name',lang)||c.package}</span>



        <h1>{pick(detail,'name',lang)}</h1>



        {pick(detail,'specialization',lang)&&<p className="gold-text">{pick(detail,'specialization',lang)}</p>}



        <p className="lead">{pick(detail,'description',lang)}</p>



        {pick(detail,'experience',lang)&&<div className="experience"><strong>{pick(detail,'experience',lang)}</strong><span>{c.years}<br/>{lang==='ar'?'حسب معلومات المركز':'As stated in the clinic presentation'}</span></div>}



        {['benefits','expertise','included','highlights'].map(key=>pick(detail,key,lang)&&(



         <div className="detail-list" key={key}>



          <h3>{key==='benefits'?c.benefits:label(key,lang)}</h3>



          {String(pick(detail,key,lang)).split('\n').map((x,i)=><p key={i}><span>✧</span>{x}</p>)}



         </div>



        ))}



        {pick(detail,'price',lang)&&<h2>{pick(detail,'price',lang)}</h2>}



        {pick(detail,'related',lang)&&<p>{c.related}: {pick(detail,'related',lang)}</p>}



        {view==='services'&&<p className="sample-note">{c.sample}</p>}



       </div>



      </section>



     :view==='services'?



      <>



       <div className="section-heading">



        <div><span className="eyebrow">{c.treatIntro}</span><h1>{c.exploreTreatments}</h1><p>{c.treatIntroText}</p></div>



        <span className="count">{data.services.filter(s=>category==='all'||s.category===category).length} {c.treatments}</span>



       </div>



       <Tabs value={category} onValueChange={setCategory}>



        <TabsList className="category-tabs">



         <TabsTrigger value="all">{c.all}</TabsTrigger>



         {cats.map(cat=><TabsTrigger value={cat.id} key={cat.id}>{pick(cat,'name',lang)}</TabsTrigger>)}



        </TabsList>



       </Tabs>



       {data.services.filter(s=>category==='all'||s.category===category).length?



       cards(
  data.services
    .filter(s=>category==='all'||s.category===category)
    .sort((a,b)=>
      Number(a.order||0)-Number(b.order||0)
    ),
  'services'
)



       :<div className="empty"><Sparkles/><h2>{c.noServices}</h2><p>{c.noServicesText}</p><button className="outline-button" onClick={()=>go('contact')}>{c.clinicInfo}<ArrowRight size={18}/></button></div>}



      </>



     :view==='doctors'?



      <>



       <div className="section-heading"><div><span className="eyebrow">{c.medicalTeam}</span><h1>{lang==='ar'?'خبرة بلمسة شخصية':'Expertise. With a personal touch.'}</h1><p>{c.doctorIntro}</p></div></div>



      {cards(
  [...data.doctors].sort(
    (a, b) => Number(a.order || 0) - Number(b.order || 0)
  ),
  'doctors'
)}



      </>



     :view==='packages'?



      <>



       <div className="section-heading"><div><span className="eyebrow">{c.curated}</span><h1>{c.packagesTitle}</h1></div></div>



       {data.packages.length?cards(data.packages,'packages'):<div className="empty"><Layers/><h2>{c.noPackages}</h2><p>{c.noPackagesText}</p><button className="gold-button" onClick={()=>go('contact')}>{c.contactClinic}<ArrowRight size={18}/></button></div>}



      </>



     :view==='about'?



      <section className="about-layout">



       <div>



        <span className="eyebrow">{lang==='ar'?'مركزنا · منذ 2018':'OUR CLINIC · EST. 2018'}</span>



        <h1>{lang==='ar'?<>رعاية متقدمة.<br/><span className="gold-text">نهج شخصي.</span></>:<>Advanced care.<br/><span className="gold-text">A personal approach.</span></>}</h1>



        <p className="lead">{pick(data.about,'overview',lang)}</p>



        <p>{pick(data.about,'profile',lang)}</p>



        {Object.entries(data.about).filter(([k,v])=>v&&!k.endsWith('_ar')&&!['overview','profile'].includes(k)).map(([k,v])=>(



         <div className="about-section" key={k}><h3>{label(k,lang)}</h3><p>{pick(data.about,k,lang)}</p></div>



        ))}



       </div>



       <img



        src={safe((data.welcome as Record<string,string>).about_image_url||'/media/image3.jpg')}



        alt="Reception at Dr. Ashish Bhola Dermatology Center"



       />



      </section>



     :<>



      <div className="section-heading">



       <div><span className="eyebrow">{c.visit}</span><h1>{c.visitTitle}</h1><p>{c.visitText}</p></div>



      </div>



      <div className="contact-layout">



       <div className="contact-card">



        <MapPin/>



        <span className="eyebrow">{c.find}</span>



        <h2>Dr. Ashish Bhola<br/>{lang==='ar'?'مركز الأمراض الجلدية':'Dermatology Center'}</h2>



        <p>{pick(data.contact,'address',lang)}</p>



        {safe(data.contact.map)&&<a className="gold-button" href={safe(data.contact.map)} target="_blank" rel="noreferrer">{lang==='ar'?'فتح الموقع في خرائط Google':'Open in Google Maps'} <ArrowRight size={18}/></a>}



       </div>



       <div className="contact-details">



        <img



         className="find-us-image"



         src={safe((data.welcome as Record<string,string>).find_us_image_url||'/media/image3.jpg')}



         alt="Find us at Dr. Ashish Bhola Dermatology Center"



        />



        <div>



         <Phone/>



         <h3>{c.call}</h3>



         {['telephone','telephone2','mobile'].map(k=>pick(data.contact,k,lang)&&<a key={k} href={'tel:'+pick(data.contact,k,lang).replace(/[^+\d]/g,'')}>{pick(data.contact,k,lang)}</a>)}



        </div>



        <div>



         <Clock/>



         <h3>{c.hours}</h3>



         <p>{pick(data.contact,'hours',lang)||(lang==='ar'?'يرجى الاتصال بالمركز لمعرفة ساعات العمل الحالية.':'Please call the clinic for current opening hours.')}</p>



        </div>



        {pick(data.contact,'email',lang)&&



         <div><Mail/><h3>{c.email}</h3><a href={'mailto:'+pick(data.contact,'email',lang)}>{pick(data.contact,'email',lang)}</a></div>



        }



        <div>



         <h3>{c.social}</h3>



         {['instagram','facebook','tiktok','snapchat'].map(k=>safe(data.contact[k])&&<a className="social" key={k} href={safe(data.contact[k])} target="_blank" rel="noreferrer">{label(k,lang)} ↗</a>)}
            


        </div>



       </div>



      </div>



     </>}



    </>



    }



   </main>



   <footer className="footer">



    <span>DR. ASHISH BHOLA DERMATOLOGY CENTER</span>



    <span>Powered by <b>Sygmetiv</b> <a href="/admin" aria-label="Open admin portal"><ShieldCheck size={16}/></a></span>



   </footer>



   <nav className="bottom-nav" aria-label="Kiosk navigation">



    {nav.map(([id,name,Icon])=>(



     <button key={id} className={view===id?'active':''} onClick={()=>go(id)}>



      <Icon size={21}/>



      <span>{c[id as keyof typeof c] as string}</span>



     </button>



    ))}



   </nav>



  </>}



  <Dialog open={!!edit} onOpenChange={o=>!o&&setEdit(null)}>



   <DialogContent className="editor-dialog">



    <DialogHeader>



     <DialogTitle>{edit?.name?c.edit+' '+pick(edit,'name',lang):c.add+' '+(section==='categories'?c.categoryWord:label(section.slice(0,-1),lang))}</DialogTitle>



     <DialogDescription>{lang==='ar'?'أدخل المحتوى بالإنجليزية والعربية ثم اضغط تطبيق التغييرات.':'Maintain English and Arabic content separately, then apply the changes.'}</DialogDescription>



    </DialogHeader>



    {edit&&



     <form onSubmit={e=>{



      e.preventDefault();



      const items=data[section as keyof Content] as Item[];



      update({...data,[section]:items.some(i=>i.id===edit.id)?items.map(i=>i.id===edit.id?edit:i):[...items,edit]});



      setEdit(null);



     }}>



      <div className="edit-grid">



       {(groupFields[section]||[]).map(field=>



        field==='image'?



         <label key={field}>



          {c.image}



          <input value={edit.image||''} placeholder={c.imageUrlHelp} onChange={e=>setEdit({...edit,image:e.target.value})}/>



          <span className="upload-control">



           <ImagePlus size={17}/>



           <input type="file" accept="image/jpeg,image/png,image/webp" onChange={async e=>{



            const f=e.target.files?.[0];



            if(!f)return;



            const form=new FormData();



            form.append('file',f);



            try{



             const r=await apiFetch('/api/upload',{method:'POST',body:form});



             const j=await r.json() as {error?:string;url:string};



             if(!r.ok)throw Error(j.error);



             setEdit(prev=>prev?{...prev,image:j.url}:prev);



             toast.success(lang==='ar'?'تم رفع الصورة':'Image uploaded');



            }catch(err){



             toast.error(err instanceof Error?err.message:c.uploadFailed);



            }finally{



             e.currentTarget.value='';



            }



           }}/>



          </span>



          <small>



{c.recommendedResolution}: {



  section === 'banners'



    ? '1920 × 600 px'



    : section === 'packages'



    ? '1200 × 800 px'



    : section === 'doctors'



    ? '1000 × 1250 px'



    : '1000 × 1000 px'



}          </small>



         </label>



        :field==='category'?



         <label key={field}>



          {label(field,lang)} · {c.englishBox}



          <Select value={edit.category} onValueChange={v=>setEdit({...edit,category:v})}>



           <SelectTrigger><SelectValue placeholder={c.selectCategoryOption}/></SelectTrigger>



           <SelectContent>{cats.map(cat=><SelectItem key={cat.id} value={cat.id}>{pick(cat,'name',lang)}</SelectItem>)}</SelectContent>



          </Select>



         </label>



        :<div className="bilingual-field" key={field}>



          <label>



           <span>{label(field,lang)} · {c.englishBox}</span>



           {['description','benefits','included','expertise','highlights'].includes(field)?



            <textarea rows={3} value={String(edit[field as keyof Item]||'')} onChange={e=>setEdit({...edit,[field]:e.target.value})}/>



           :<input required={field==='name'} type={field==='order'?'number':'text'} value={String(edit[field as keyof Item]||'')} onChange={e=>setEdit({...edit,[field]:e.target.value})}/>}



          </label>



          <label className="arabic-field">



           <span>{label(field,lang)} · {c.arabicBox}</span>



           {['description','benefits','included','expertise','highlights'].includes(field)?



            <textarea dir="rtl" rows={3} value={String(edit[arKey(field) as keyof Item]||'')} onChange={e=>setEdit({...edit,[arKey(field)]:e.target.value})}/>



           :<input dir="rtl" type="text" value={String(edit[arKey(field) as keyof Item]||'')} onChange={e=>setEdit({...edit,[arKey(field)]:e.target.value})}/>}



          </label>



         </div>



       )}



      </div>



      <button className="gold-button" type="submit">{c.apply} <ArrowRight size={18}/></button>



     </form>



    }



   </DialogContent>



  </Dialog>



  <AlertDialog open={!!remove} onOpenChange={o=>!o&&setRemove(null)}>



   <AlertDialogContent>



    <AlertDialogHeader>



     <AlertDialogTitle>{lang==='ar'?'حذف '+pick(remove,'name',lang)+'؟':'Delete '+pick(remove,'name',lang)+'?'}</AlertDialogTitle>



     <AlertDialogDescription>{lang==='ar'?'سيتم حذف العنصر عند نشر التغييرات.':'This removes the item when you publish your changes.'}</AlertDialogDescription>



    </AlertDialogHeader>



    <AlertDialogFooter>



     <AlertDialogCancel>{c.cancel}</AlertDialogCancel>



     <AlertDialogAction onClick={()=>{



      if(section==='categories'&&data.services.some(s=>s.category===remove?.id)){



       toast.error(lang==='ar'?'انقل الخدمات إلى فئة أخرى قبل حذف هذه الفئة.':'Move services to another category before deleting this category.');



       setRemove(null);



       return;



      }



      update({...data,[section]:(data[section as keyof Content] as Item[]).filter(i=>i.id!==remove?.id)});



      setRemove(null);



     }}>{lang==='ar'?'حذف':'Delete item'}</AlertDialogAction>



    </AlertDialogFooter>



   </AlertDialogContent>



  </AlertDialog>



 </div>;



}
