import { Routes } from '@angular/router';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { Service } from './pages/service/service';
import { Home } from './pages/home/home';
import { Web } from './pages/web/web';
import { Ai } from './pages/ai/ai';
import { Cyber } from './pages/cyber/cyber';
import { Cloud } from './pages/cloud/cloud';

export const routes: Routes = [
    {path:'',redirectTo:'home',pathMatch:'full'},
    {path:'home',component:Home},
    {path:'about',component:About},
    {path:'contact',component:Contact},
    {path:'service',component:Service},
    {path:'web',component:Web},
    {path:'ai',component:Ai},
    {path:'cyber',component:Cyber},
    {path:'cloud',component:Cloud},
    
];
