
import { Component } from '@angular/core';

import { Header } from '../../components/header/header';
import { Footer } from '../../components/footer/footer';

import { Hero } from '../../sections/hero/hero';
import { About } from '../../sections/about/about';
import { Wellness } from '../../sections/wellness/wellness';
import { WombRitual } from '../../sections/womb-ritual/womb-ritual';
import { Contact } from '../../sections/contact/contact';

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [
    Header,
    Hero,
    About,
    Wellness,
    WombRitual,
    Contact,
    Footer
  ],
  templateUrl: './landing.html',
  styleUrl: './landing.css'
})
export class LandingPage {}
