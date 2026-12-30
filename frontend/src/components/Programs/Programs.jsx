import React, { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import lenskartStoreImage from '../../assets/lenskart_store.webp'
import lenskartLogo from '../../assets/lenskart.png'
import relationshipManagerPiramalImage from '../../assets/relationship manager.jpg'
import lenskartRetailSalesImage from '../../assets/lenskart - retail sales associate.jpg'
import clinicalTechnicianImage from '../../assets/clinical technician.jpg'
import udaanCardLogo from '../../assets/udaan_temporary_logo.png'
import piramalCardLogo from '../../assets/piramal_small.png'
import lenskartHomeLogo from '../../assets/lenskart_home_logo.png'
import piramalHomeLogo from '../../assets/piramal_home_logo.png'
import checkinbg from '../../assets/checkinbg.png'
import avivaDsImage from '../../assets/aviva_ds.webp'
import avivaAsImage from '../../assets/aviva_as.webp'
import avivaSmallLogo from '../../assets/aviva_logo_small_card.png'
import avivaLogo from '../../assets/aviva_logo.png'
import mahindraProgramImage from '../../assets/desk.webp'
import mahindraFinanceSmallLogo from '../../assets/mahindra_finance_small_logo_logo.png'
import mahindraFinanceHomeLogo from '../../assets/mahindra_finance_logo.png'
import kotakLogo from '../../assets/kotak_logo.svg'
import kotakSmallLogo from '../../assets/kotak_small_logo.png'
import kotakProgramImage from '../../assets/Kotak_program.webp'
import kotakBankLogo from '../../assets/Kotak_bank.svg'
import kotakSmallBankLogo from '../../assets/kotak_small_bank.svg'
import kotakGoldImage from '../../assets/kotak_gold.webp'
import pgpbmDesktopImage from '../../assets/desktop.jpg'
import bankingSalesDesktopImage from '../../assets/banking_sales_desktop.webp'
import mobileSalesOfficerImage from '../../assets/mobile_sales_officer.webp'
import heroFinanceRmImage from '../../assets/hero_finance_rm.webp'
import heroCoImage from '../../assets/hero_co.webp'
import heroComImage from '../../assets/hero_com.webp'
import heroCcmImage from '../../assets/hero-ccm.png'
import heroLogo from '../../assets/hero_logo.svg'
import heroSmallLogo from '../../assets/hero_small_logo.png'
import yesBankSoImage from '../../assets/yesbank-so.png'
import goldProImage from '../../assets/GoldPro.png'
import bandhanBankLogo from '../../assets/bandhan_bank_logo.webp'
import bandhanMiniLogo from '../../assets/animation_bandhan_logo.svg'
import edtechLargeImage from '../../assets/Edtech_larg.png'
import vedantuSmallLogo from '../../assets/Vedantu_small_logo.svg'
import vedantuHomeLogo from '../../assets/vedantu-logo 1.svg'
import adityaMainImage from '../../assets/aditya-main.jpg'
import adityaLogo from '../../assets/aditya-logo.svg'
import adityaSmallLogo from '../../assets/aditya-small.svg'
import axisBankHomeImage from '../../assets/axis-bank-home.png'
import axisBankSmallLogo from '../../assets/Axis-new_small.svg'
import { trackMicrositeClick } from '../../utils/analytics'
import { appendUtmToUrl } from '../../services/crmService'
import NorthEastIcon from '../icons/NorthEastIcon'
import './Programs.css'

// Keep "LPA + PLP" on one line to prevent awkward wrapping
const DetailsText = ({ text }) => {
  if (!text) return null
  if (typeof text !== 'string') return text
  const parts = text.split(/(LPA\s*\+\s*PLP)/)
  return parts.map((part, i) =>
    /LPA\s*\+\s*PLP/.test(part) ? (
      <span key={i} style={{ whiteSpace: 'nowrap' }}>{part}</span>
    ) : (
      part
    )
  )
}

// Map program label to home logo (null = no logo)
const getProgramHomeLogo = (programLabel) => {
  switch (programLabel) {
    case 'Piramal ProEdge Program': return { src: piramalHomeLogo, alt: 'Piramal Finance' }
    case 'Lenskart Program': return { src: lenskartHomeLogo, alt: 'Lenskart' }
    case 'Lenskart EyeTech Program': return { src: lenskartHomeLogo, alt: 'Lenskart' }
    case 'Aviva Nirmaan Program': return { src: avivaLogo, alt: 'Aviva' }
    case 'Mahindra Finance Prarambh Program': return { src: mahindraFinanceHomeLogo, alt: 'Mahindra Finance' }
    case 'Kotak Gold Excellence Program': return { src: kotakBankLogo, alt: 'Kotak Bank' }
    case 'Talent Accelerator Program': return { src: kotakLogo, alt: 'Kotak Prime' }
    case 'Housing Finance Pragati Program': return { src: heroLogo, alt: 'Hero Housing Finance' }
    case 'Bandhan Bank Aspiring Bank Champions Programme': return { src: bandhanBankLogo, alt: 'Bandhan Bank' }
    case 'EdTech Launchpad Program': return { src: vedantuHomeLogo, alt: 'Vedantu' }
    case 'ABC Finishing School Program': return { src: adityaLogo, alt: 'ABC Finishing School' }
    case 'Postgraduate Program in Banking Management': return null
    case 'Banking Sales Program':
    case 'Banking Sales Program - Business Development Executive': return null
    default: return null
  }
}

const Programs = () => {
  const [currentCardIndex, setCurrentCardIndex] = useState(0)
  const [isDesktopPrograms, setIsDesktopPrograms] = useState(
    () => window.matchMedia('(min-width: 769px)').matches
  )
  const carouselRef = useRef(null)
  const cardRefs = useRef([])
  const autoAdvanceTimeoutRef = useRef(null)
  // Visual slot of the mini-card track. Equals programCards.length when parked on the clones.
  const carouselTrackRef = useRef(null)
  const carouselWrapTokenRef = useRef(0)

  const programCards = [
    {
      id: 1,
      logo: axisBankSmallLogo,
      logoClass: 'program-mini-card-logo--axis',
      title: 'Axis Bank Virtual Relationship Manager Program - Virtual Relationship Manager',
      url: 'https://elevatevrm.crack-ed.com/',
    },
    {
      id: 2,
      logo: udaanCardLogo,
      title: 'GoldPro Career Program - Gold Loan Sales Manager',
      url: 'https://freechargegoldsm.crack-ed.com/',
    },
    {
      id: 3,
      logo: adityaSmallLogo,
      logoClass: 'program-mini-card-logo--aditya',
      title: 'ABC Finishing School Program - Certified Health Insurance Manager',
      url: 'https://adityabirlanhim.crack-ed.com/',
    },
    {
      id: 4,
      logo: heroSmallLogo,
      title: 'Housing Finance Pragati Program - Central Credit Manager',
      url: 'https://herofinanceccm.crack-ed.com/',
    },
    {
      id: 5,
      logo: heroSmallLogo,
      title: 'Housing Finance Pragati Program - Collection Officer',
      url: 'https://herofinanceco.crack-ed.com/',
    },
    {
      id: 6,
      logo: udaanCardLogo,
      title: 'Yes Bank Rise Program - Sales Officer',
      url: 'https://yesbankso.crack-ed.com/',
    },
    {
      id: 7,
      logo: vedantuSmallLogo,
      title: 'EdTech Launchpad Program',
      url: 'https://edtechse.crack-ed.com/',
    },
    {
      id: 8,
      logo: kotakSmallBankLogo,
      title: 'Kotak Gold Excellence Program - Gold Loan Relationship Officer',
      url: 'https://kotakmahindraro.crack-ed.com/',
    },
    {
      id: 9,
      logo: heroSmallLogo,
      title: 'Housing Finance Pragati Program - Relationship Manager',
      url: 'https://herofinancerm.crack-ed.com/',
    },
    {
      id: 10,
      logo: heroSmallLogo,
      title: 'Housing Finance Pragati Program - Credit and Operations Manager',
      url: 'https://herofinancecom.crack-ed.com/',
    },
    {
      id: 11,
      logo: bandhanMiniLogo,
      title: 'Bandhan Bank Aspiring Bank Champions Programme - Assistant Manager',
      url: 'https://bandhanbankassistantmanager.crack-ed.com/',
    },
    {
      id: 12,
      logo: kotakSmallLogo,
      title: 'Talent Accelerator Program - Sales Executive',
      url: 'https://kotakmahindraso.crack-ed.com/',
    },
    {
      id: 13,
      logo: udaanCardLogo,
      title: 'Banking Sales Program - Business Development Executive',
      url: 'https://bspso.crack-ed.com',
    },
    {
      id: 14,
      logo: mahindraFinanceSmallLogo,
      title: 'Mahindra Finance Prarambh Program - Business Executive (Vehicle Loan - Field Sales)',
      url: 'https://mahindrafinancebe.crack-ed.com/',
    },
    {
      id: 15,
      logo: piramalCardLogo,
      title: 'Piramal ProEdge Program - Relationship Manager',
      url: 'https://piramal.crack-ed.com/portal',
    },
    {
      id: 16,
      logo: avivaSmallLogo,
      title: 'Aviva Nirmaan Program - Direct Sales Executive',
      url: 'https://avivads.crack-ed.com',
    },
    {
      id: 17,
      logo: avivaSmallLogo,
      title: 'Aviva Nirmaan Program - Agency Sales Executive',
      url: 'https://avivaas.crack-ed.com',
    },
  ]

  // Featured card index: the first visible card in carousel (shown on main background)
  const featuredCardIndex = currentCardIndex >= programCards.length ? 0 : currentCardIndex

  // Get program details for any card (used for featured card and mobile scroll cards)
  const getProgramDetailsForCard = (card) => {
    if (!card) return null

    // Map program titles to background images
    const imageMap = {
      'Lenskart EyeTech Program - Clinical Technician': clinicalTechnicianImage,
      'Lenskart EyeTech Program - Retail Sales Associate': lenskartRetailSalesImage,
      'Piramal ProEdge Program - Relationship Manager': relationshipManagerPiramalImage,
      'Mahindra Finance Prarambh Program - Business Executive (Vehicle Loan - Field Sales)': mahindraProgramImage,
      'Kotak Gold Excellence Program - Gold Loan Relationship Officer': kotakGoldImage,
      'Talent Accelerator Program - Sales Executive': kotakProgramImage,
      'Housing Finance Pragati Program - Relationship Manager': heroFinanceRmImage,
      'Housing Finance Pragati Program - Collection Officer': heroCoImage,
      'Housing Finance Pragati Program - Credit and Operations Manager': heroComImage,
      'Housing Finance Pragati Program - Central Credit Manager': heroCcmImage,
    }

    const newProgramsMap = {
      'Axis Bank Virtual Relationship Manager Program - Virtual Relationship Manager': {
        programLabel: 'Axis Bank Virtual Relationship Manager Program',
        logo: axisBankSmallLogo,
        details: 'Join as an Assistant Manager and secure a CTC of minimum ₹3,35,874',
        duration: '5-weeks (166 hours) online program',
        image: axisBankHomeImage,
        mobileBackgroundPosition: '30% center',
      },
      'ABC Finishing School Program - Certified Health Insurance Manager': {
        programLabel: 'ABC Finishing School Program',
        logo: adityaLogo,
        details: 'Join as a Certified Health Insurance Manager and secure a CTC of ₹3.5 LPA + Incentives.',
        duration: 'A dedicated 7-month program',
        image: adityaMainImage,
        mobileBackgroundPosition: '22% center',
      },
      'EdTech Launchpad Program': {
        programLabel: 'EdTech Launchpad Program',
        roleTitle: 'Academic Counsellor',
        logo: vedantuSmallLogo,
        details: 'Join as an Academic Counsellor with a CTC of ₹4 LPA + Incentives',
        duration: '4-months program',
        image: edtechLargeImage,
        mobileBackgroundPosition: '20% center',
      },
      'Yes Bank Rise Program - Sales Officer': {
        programLabel: 'Yes Bank Rise Program',
        logo: udaanCardLogo,
        details: 'Join as a Sales Officer with a CTC of upto ₹4.5 LPA + Incentives',
        duration: '12 months apprenticeship program',
        image: yesBankSoImage,
        mobileBackgroundPosition: '15% center',
      },
      'GoldPro Career Program - Gold Loan Sales Manager': {
        programLabel: 'GoldPro Career Program',
        logo: udaanCardLogo,
        details: 'Join as a Gold Loan Sales Manager and secure a CTC of ₹4 LPA + Incentives.',
        duration: '21-days online program',
        image: goldProImage,
        mobileBackgroundPosition: '22% center',
      },
      'Kotak Gold Excellence Program - Gold Loan Relationship Officer': {
        programLabel: 'Kotak Gold Excellence Program',
        logo: kotakBankLogo,
        details: 'Join as an Associate (2-years Fixed Term Contract)* with a CTC of ₹3.5 LPA (Fixed) + Performance Linked Pay*',
        duration: '1-month program',
        image: kotakGoldImage,
      },
      'Housing Finance Pragati Program - Relationship Manager': {
        programLabel: 'Housing Finance Pragati Program',
        logo: heroLogo,
        details: 'Join as a Relationship Manager - Mortgage Sales and secure a CTC of ₹3.6 LPA*',
        duration: '15-days program',
        disclaimer: '*₹3.28 Fixed Salary for Delhi, ₹2.75 Fixed Salary for other cities + ₹ 85,000 average incentives',
        image: heroFinanceRmImage,
      },
      'Housing Finance Pragati Program - Collection Officer': {
        programLabel: 'Housing Finance Pragati Program',
        logo: heroLogo,
        details: 'Join as a Collection Officer and secure a CTC of Rs 5 LPA',
        duration: '1-month program',
        image: heroCoImage,
      },
      'Housing Finance Pragati Program - Credit and Operations Manager': {
        programLabel: 'Housing Finance Pragati Program',
        logo: heroLogo,
        details: 'Join as a Credit and Operations Manager and secure a CTC of Rs 4 LPA',
        duration: '1-month program',
        image: heroComImage,
        mobileBackgroundPosition: '20% center',
      },
      'Housing Finance Pragati Program - Central Credit Manager': {
        programLabel: 'Housing Finance Pragati Program',
        logo: heroLogo,
        details: 'Join as a Central Credit Manager and secure a CTC of ₹5 LPA + Incentives.',
        duration: '1-month program',
        image: heroCcmImage,
        mobileBackgroundPosition: '22% center',
      },
      'Piramal ProEdge Program - Relationship Manager': {
        programLabel: 'Piramal ProEdge Program',
        logo: piramalCardLogo,
        details: 'Join as a Relationship Manager with a CTC of Rs 2.74 LPA + Variable upto 3 LPA',
        duration: '5-week program',
        image: relationshipManagerPiramalImage,
      },
      'Mahindra Finance Prarambh Program - Business Executive (Vehicle Loan - Field Sales)': {
        programLabel: 'Mahindra Finance Prarambh Program',
        logo: mahindraFinanceHomeLogo,
        details: 'Join as a Business Executive (Vehicle Loan - Field Sales) with a CTC of Rs 3.5 LPA + incentives',
        duration: '1-month online program',
        image: mahindraProgramImage,
      },
      'Talent Accelerator Program - Sales Executive': {
        programLabel: 'Talent Accelerator Program',
        logo: kotakLogo,
        details: 'Join as a Sales Executive (2-Wheeler Finance) at Kotak Prime and secure a CTC of up to ₹3.5 LPA + Incentives',
        duration: '21-days online program',
        disclaimer: '*CTC for Delhi is ₹3.5 LPA, for other cities it is ₹3 LPA',
        image: kotakProgramImage,
      },
      'Aviva Nirmaan Program - Direct Sales Executive': {
        programLabel: 'Aviva Nirmaan Program',
        logo: avivaDsImage,
        details: 'Join as a Front Line Sales Executive - Direct Sales with a CTC of Rs 3.5 LPA + variable',
        duration: '3-month program',
        image: avivaDsImage,
      },
      'Aviva Nirmaan Program - Agency Sales Executive': {
        programLabel: 'Aviva Nirmaan Program',
        logo: avivaAsImage,
        details: 'Join as a Front Line Sales Executive - Agency Sales with a CTC of Rs 3.5 LPA + variable',
        duration: '3-month program',
        image: avivaAsImage,
      },
      'Bandhan Bank Aspiring Bank Champions Programme - Assistant Manager': {
        programLabel: 'Bandhan Bank Aspiring Bank Champions Programme',
        shortProgramLabel: 'Bandhan Bank Aspiring Bank Champions Programme',
        logo: bandhanBankLogo,
        details: 'Join as an Assistant Manager with a CTC of 4 LPA*',
        duration: '6-month program',
        disclaimer: '*Variable Pay for all eligible employees will be paid over and above their Annual Fixed Pay. This is however subject to performance of the Bank, Department, and Individual*',
        image: pgpbmDesktopImage,
      },
      'Banking Sales Program - Business Development Executive': {
        programLabel: 'Banking Sales Program',
        logo: udaanCardLogo,
        details: 'Join as a Business Development Executive with a CTC of ₹2.75 to ₹3.25 LPA',
        duration: '15 days program',
        image: bankingSalesDesktopImage,
        mobileImage: mobileSalesOfficerImage,
      },
    }

    if (newProgramsMap[card.title]) {
      const prog = newProgramsMap[card.title]
      return {
        logo: prog.logo,
        programLabel: prog.programLabel,
        shortProgramLabel: prog.shortProgramLabel,
        title: prog.roleTitle ?? card.title,
        details: prog.details,
        duration: prog.duration,
        disclaimer: prog.disclaimer,
        image: prog.image,
        mobileImage: prog.mobileImage ?? prog.image,
        mobileBackgroundPosition: prog.mobileBackgroundPosition,
      }
    }

    // Lenskart EyeTech cards
    const detailsMap = {
      'Lenskart EyeTech Program - Clinical Technician': {
        details: 'Join as a Clinical Technician with a CTC of Rs 2.64 LPA',
        duration: '6-months program',
      },
      'Lenskart EyeTech Program - Retail Sales Associate': {
        details: 'Join as a Sales Associate with a CTC of Rs 3.5 LPA',
        duration: '5-week program',
      },
    }
    return {
      logo: lenskartLogo,
      programLabel: 'Lenskart EyeTech Program',
      title: card.title,
      details: detailsMap[card.title]?.details || 'Join our program',
      duration: detailsMap[card.title]?.duration || '2-month program',
      image: imageMap[card.title] || lenskartStoreImage,
      mobileImage: imageMap[card.title] || lenskartStoreImage,
    }
  }

  const currentProgramDetails = getProgramDetailsForCard(programCards[featuredCardIndex])

  // Short label for small/mini program cards (PGP only)
  const getSmallCardTitle = (card) => {
    if (card.title === 'ABC Finishing School Program - Certified Health Insurance Manager') return 'ABC Finishing School - Health Insurance Manager'
    if (card.title === 'EdTech Launchpad Program') return 'EdTech Launchpad - Academic Counsellor'
    if (card.title === 'Bandhan Bank Aspiring Bank Champions Programme - Assistant Manager') return 'Bandhan Bank Aspiring Bank Champions - Assistant Manager'
    if (card.title === 'Banking Sales Program - Business Development Executive') return 'Banking Sales - Business Development Executive'
    if (card.title === 'Housing Finance Pragati Program - Relationship Manager') return 'Housing Finance Pragati - Relationship Manager'
    if (card.title === 'Housing Finance Pragati Program - Collection Officer') return 'Housing Finance Pragati - Collection Officer'
    if (card.title === 'Housing Finance Pragati Program - Credit and Operations Manager') return 'Housing Finance Pragati - Credit and Operations Manager'
    if (card.title === 'Housing Finance Pragati Program - Central Credit Manager') return 'Housing Finance Pragati - Central Credit Manager'
    if (card.title === 'Mahindra Finance Prarambh Program - Business Executive (Vehicle Loan - Field Sales)') return 'Mahindra Finance Prarambh - Business Executive'
    if (card.title === 'Talent Accelerator Program - Sales Executive') return 'Talent Accelerator Program - Sales Executive'
    if (card.title === 'Kotak Gold Excellence Program - Gold Loan Relationship Officer') return 'Kotak Gold Excellence - Gold Loan Relationship Officer'
    if (card.title === 'GoldPro Career Program - Gold Loan Sales Manager') return 'GoldPro - Gold Loan Sales Manager'
    if (card.title === 'Axis Bank Virtual Relationship Manager Program - Virtual Relationship Manager') return 'Axis Bank - Virtual Relationship Manager'
    return card.title
  }

  // Get display title (strip program prefix)
  const getDisplayTitle = (title) => {
    if (title === 'Mahindra Finance Prarambh Program - Business Executive (Vehicle Loan - Field Sales)') {
      return 'Business Executive'
    }
    return title
      .replace('Lenskart EyeTech Program - ', '')
      .replace('Piramal ProEdge Program - ', '')
      .replace('Aviva Nirmaan Program - ', '')
      .replace('Bandhan Bank Aspiring Bank Champions Programme - ', '')
      .replace('Mahindra Finance Prarambh Program - ', '')
      .replace('Talent Accelerator Program - ', '')
      .replace('Kotak Gold Excellence Program - ', '')
      .replace('Yes Bank Rise Program - ', '')
      .replace('GoldPro Career Program - ', '')
      .replace('Axis Bank Virtual Relationship Manager Program - ', '')
      .replace('ABC Finishing School Program - ', '')
      .replace('Housing Finance Pragati Program - ', '')
      .replace('Banking Sales Program - ', '')
  }

  useEffect(() => {
    const track = carouselRef.current
    if (!isDesktopPrograms || !track) {
      carouselTrackRef.current = null
      return undefined
    }

    const count = programCards.length
    if (count === 0) return undefined

    const links = track.querySelectorAll('.program-mini-card-link')
    const cardSpacing = links.length >= 2
      ? links[1].offsetLeft - links[0].offsetLeft
      : 194
    // Mini cards show the next two programs after the featured one.
    const logicalIndex = (featuredCardIndex + 1) % count
    const previous = carouselTrackRef.current

    const apply = (index, animate) => {
      track.style.transition = animate ? 'transform 0.3s ease' : 'none'
      track.style.transform = `translateX(${-index * cardSpacing}px)`
    }

    if (previous == null) {
      apply(logicalIndex, false)
      carouselTrackRef.current = logicalIndex
      return undefined
    }

    // Slot `count` is a clone of slot 0, so it is the same picture as the start.
    const from = previous === count ? 0 : previous
    const wrappingForward = from === count - 1 && logicalIndex === 0
    const wrappingBackward = from === 0 && logicalIndex === count - 1

    // Includes the Strict Mode re-run, which sees the track already parked on the clone.
    if (wrappingForward || (previous === count && logicalIndex === 0)) {
      const token = ++carouselWrapTokenRef.current
      if (previous !== count) {
        apply(count, true)
        carouselTrackRef.current = count
      }
      const snapToStart = () => {
        if (carouselWrapTokenRef.current !== token) return
        carouselWrapTokenRef.current += 1
        apply(0, false)
        carouselTrackRef.current = 0
      }
      const onEnd = (event) => {
        if (event.target !== track || event.propertyName !== 'transform') return
        snapToStart()
      }
      // transitionend does not fire if the track is off-screen, so snap after the slide.
      const snapTimer = window.setTimeout(snapToStart, 320)
      track.addEventListener('transitionend', onEnd)
      return () => {
        window.clearTimeout(snapTimer)
        track.removeEventListener('transitionend', onEnd)
      }
    }

    if (wrappingBackward) {
      carouselWrapTokenRef.current += 1
      apply(count, false)
      void track.offsetWidth
      apply(count - 1, true)
      carouselTrackRef.current = count - 1
      return undefined
    }

    if (previous === count) {
      apply(0, false)
      void track.offsetWidth
    }
    apply(logicalIndex, true)
    carouselTrackRef.current = logicalIndex
    return undefined
  }, [currentCardIndex, featuredCardIndex, isDesktopPrograms, programCards.length])

  const resetAutoAdvance = () => {
    if (autoAdvanceTimeoutRef.current) {
      clearTimeout(autoAdvanceTimeoutRef.current)
      autoAdvanceTimeoutRef.current = null
    }

    autoAdvanceTimeoutRef.current = setTimeout(() => {
      setCurrentCardIndex((prev) => (prev + 1) % programCards.length)
    }, 8000)
  }

  const nextCard = () => {
    if (autoAdvanceTimeoutRef.current) {
      clearTimeout(autoAdvanceTimeoutRef.current)
      autoAdvanceTimeoutRef.current = null
    }

    setCurrentCardIndex((prev) => (prev + 1) % programCards.length)
  }

  const prevCard = () => {
    if (autoAdvanceTimeoutRef.current) {
      clearTimeout(autoAdvanceTimeoutRef.current)
      autoAdvanceTimeoutRef.current = null
    }

    setCurrentCardIndex((prev) => (prev - 1 + programCards.length) % programCards.length)
  }

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 769px)')
    const onChange = () => setIsDesktopPrograms(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // Initialize auto-advance on desktop only
  useEffect(() => {
    if (!isDesktopPrograms) {
      if (autoAdvanceTimeoutRef.current) {
        clearTimeout(autoAdvanceTimeoutRef.current)
        autoAdvanceTimeoutRef.current = null
      }
      return undefined
    }

    resetAutoAdvance()

    return () => {
      if (autoAdvanceTimeoutRef.current) {
        clearTimeout(autoAdvanceTimeoutRef.current)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentCardIndex, isDesktopPrograms])

  return (
    <section className="programs-section">
      <div className="programs-container">
        <div className="programs-header">
          <div className="programs-header-text">
            <div className="programs-badge">100% Job-Ready Programs</div>
            <p className="programs-subtitle">Built for real roles. Backed by real employers.</p>
          </div>
          {!isDesktopPrograms && (
            <div className="mobilesection">
              <div className="mobile-program-cards-wrapper">
                <div className="mobile-program-cards">
                  {programCards.map((card) => {
                    const details = getProgramDetailsForCard(card)
                    if (!details) return null
                    const mobileBackgroundPosition =
                      details.mobileBackgroundPosition ??
                      (details.programLabel === 'Mahindra Finance Prarambh Program' ? '30% center' : 'center')
                    return (
                      <a
                        key={card.id}
                        href={appendUtmToUrl(card.url)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mobile-program-card-link"
                        aria-label={`Learn more about ${card.title}`}
                        onClick={() => trackMicrositeClick(card.title)}
                      >
                        <div className="mobile-program-card">
                          <div className="mobile-program-card-image">
                            <img
                              src={details.mobileImage || details.image}
                              alt={getDisplayTitle(details.title) || details.programLabel || ''}
                              width="304"
                              height="478"
                              loading="lazy"
                              decoding="async"
                              style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                objectPosition: mobileBackgroundPosition
                              }}
                            />
                            <div className="mobile-program-card-content">
                              {(() => {
                                const logoInfo = getProgramHomeLogo(details.programLabel || 'Lenskart Program')
                                if (!logoInfo) return null
                                const isAviva = logoInfo.alt === 'Aviva'
                                const isMahindra = logoInfo.alt === 'Mahindra Finance'
                                const isBandhan = logoInfo.alt === 'Bandhan Bank'
                                const isKotakBank = logoInfo.alt === 'Kotak Bank'
                                const isVedantu = logoInfo.alt === 'Vedantu'
                                const isAditya = logoInfo.alt === 'ABC Finishing School'
                                return (
                                  <div className={`mobile-program-card-logo${isAviva ? ' mobile-program-card-logo--aviva' : ''}${isMahindra ? ' mobile-program-card-logo--mahindra' : ''}${isBandhan ? ' mobile-program-card-logo--bandhan' : ''}${isKotakBank ? ' mobile-program-card-logo--kotak-bank' : ''}${isVedantu ? ' mobile-program-card-logo--vedantu' : ''}${isAditya ? ' mobile-program-card-logo--aditya' : ''}`}>
                                    <img src={logoInfo.src} alt={logoInfo.alt} width="160" height="28" loading="lazy" decoding="async" />
                                  </div>
                                )
                              })()}
                              <div className="mobile-program-card-label">{details.shortProgramLabel ?? details.programLabel}</div>
                              <div className="mobile-program-card-title">{getDisplayTitle(details.title)}</div>
                              <div className="mobile-program-card-details">
                                <div className="mobile-program-card-detail">
                                  <img src={checkinbg} alt="" className="mobile-program-check" width="16" height="16" loading="lazy" decoding="async" />
                                  <span><DetailsText text={details.details} /></span>
                                </div>
                                <div className="mobile-program-card-detail">
                                  <img src={checkinbg} alt="" className="mobile-program-check" width="16" height="16" loading="lazy" decoding="async" />
                                  <span>{details.duration}</span>
                                </div>
                                {details.disclaimer && (
                                  <p className="mobile-program-disclaimer">{details.disclaimer}</p>
                                )}
                              </div>
                            </div>
                          </div>
                          <div className="mobile-program-card-footer">
                            <span className="mobile-program-learn-more">
                              Learn More
                              <svg
                                className="mobile-program-learn-more-arrow"
                                width="16"
                                height="16"
                                viewBox="0 0 16 16"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                aria-hidden="true"
                                focusable="false"
                              >
                                <path
                                  d="M2.5 8H13.5M13.5 8L9 3.5M13.5 8L9 12.5"
                                  stroke="currentColor"
                                  strokeWidth="1.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </span>
                          </div>
                        </div>
                      </a>
                    )
                  })}
                </div>
              </div>
            </div>
          )}
          <div className="btnadjustment">
            <Link
              to="/programs"
              className="view-all-button1"
              aria-label={isDesktopPrograms ? 'View all programs' : 'Explore all programs'}
            >
              {isDesktopPrograms ? 'View All' : 'Explore all Programs'}
              <NorthEastIcon className="north-east-icon" />
            </Link>
          </div>
        </div>

        {isDesktopPrograms && (
          <div
            className="programs-background-container"
            style={{
              backgroundImage: `url(${currentProgramDetails?.image || lenskartStoreImage})`,
              backgroundPosition: 'center 60%',
            }}
          >
            <div className="progress-bar-container-top">
              <div
                key={currentCardIndex}
                className="progress-bar progress-bar--run"
              ></div>
            </div>
            <div className="programs-content-wrapper">
              <div className="programs-main-container">
                {currentProgramDetails && (
                  <div className="program-card">
                    <div className="program-card-content">
                      <div className="program-card-panel">
                        {(() => {
                          const programLabel = currentProgramDetails.programLabel || 'Lenskart Program'
                          const logoInfo = getProgramHomeLogo(programLabel)
                          if (!logoInfo) return null
                          const isMahindra = logoInfo.alt === 'Mahindra Finance'
                          const isBandhan = logoInfo.alt === 'Bandhan Bank'
                          const isKotakBank = logoInfo.alt === 'Kotak Bank'
                          const isVedantu = logoInfo.alt === 'Vedantu'
                          const isAditya = logoInfo.alt === 'ABC Finishing School'
                          return (
                            <div className={`program-logo-above${isMahindra ? ' program-logo-above--mahindra' : ''}${isBandhan ? ' program-logo-above--bandhan' : ''}${isKotakBank ? ' program-logo-above--kotak-bank' : ''}${isVedantu ? ' program-logo-above--vedantu' : ''}${isAditya ? ' program-logo-above--aditya' : ''}`}>
                              <img src={logoInfo.src} alt={logoInfo.alt} width="180" height="40" decoding="async" />
                            </div>
                          )
                        })()}
                        <div className="program-card-label">
                          {currentProgramDetails.programLabel || 'Lenskart Program'}
                        </div>
                        <div className="program-details">
                          <div className="program-card-title">
                            {getDisplayTitle(currentProgramDetails.title)}
                          </div>
                          <ul className="program-info-list">
                            <li><DetailsText text={currentProgramDetails.details} /></li>
                            <li>{currentProgramDetails.duration}</li>
                          </ul>
                          {currentProgramDetails.disclaimer && (
                            <p className="program-disclaimer">{currentProgramDetails.disclaimer}</p>
                          )}
                          <a
                            href={appendUtmToUrl(programCards[featuredCardIndex]?.url || '#')}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Learn more about ${programCards[featuredCardIndex]?.title || currentProgramDetails.programLabel}`}
                            onClick={() => trackMicrositeClick(programCards[featuredCardIndex]?.title)}
                          >
                            <button className="learn-more-button">
                              Learn More
                              <span
                                aria-hidden="true"
                                style={{
                                  position: 'absolute',
                                  width: 1,
                                  height: 1,
                                  padding: 0,
                                  margin: -1,
                                  overflow: 'hidden',
                                  clip: 'rect(0, 0, 0, 0)',
                                  whiteSpace: 'nowrap',
                                  border: 0,
                                }}
                              >
                                {` about ${programCards[featuredCardIndex]?.title || currentProgramDetails.programLabel}`}
                              </span>
                            </button>
                          </a>
                        </div>
                      </div>
                    </div>

                    <div className="program-card-image">
                      <img src={currentProgramDetails.image} alt={currentProgramDetails.programLabel || currentProgramDetails.title || ''} className="program-store-image" width="800" height="500" decoding="async" />
                    </div>
                  </div>
                )}
              </div>

              <div className="program-cards-carousel">
                <div className="program-cards-wrapper">
                  <div
                    className="program-cards-container"
                    ref={carouselRef}
                    onWheel={(e) => e.preventDefault()}
                    onTouchMove={(e) => e.preventDefault()}
                    onMouseDown={(e) => e.preventDefault()}
                  >
                    {programCards.map((card, index) => (
                      <a
                        key={card.id}
                        href={appendUtmToUrl(card.url)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="program-mini-card-link"
                        ref={(el) => (cardRefs.current[index] = el)}
                        onClick={() => trackMicrositeClick(card.title)}
                      >
                        <div className="program-mini-card">
                          <div className="program-mini-card-logo-wrap">
                            <img src={card.logo} alt={card.title} className={`program-mini-card-logo${card.logoClass ? ` ${card.logoClass}` : ''}`} width="40" height="40" loading="lazy" decoding="async" />
                          </div>
                          <p className="program-mini-card-title">{getSmallCardTitle(card)}</p>
                        </div>
                      </a>
                    ))}
                    {/* First two cards repeated so the track can step forward without rewinding */}
                    {programCards.slice(0, 2).map((card, index) => (
                      <a
                        key={`${card.id}-duplicate`}
                        href={appendUtmToUrl(card.url)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="program-mini-card-link"
                        ref={(el) => (cardRefs.current[programCards.length + index] = el)}
                        onClick={() => trackMicrositeClick(card.title)}
                      >
                        <div className="program-mini-card">
                          <div className="program-mini-card-logo-wrap">
                            <img src={card.logo} alt={card.title} className={`program-mini-card-logo${card.logoClass ? ` ${card.logoClass}` : ''}`} width="40" height="40" loading="lazy" decoding="async" />
                          </div>
                          <p className="program-mini-card-title">{getSmallCardTitle(card)}</p>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
                <div className="program-cards-navigation">
                  <div className="navigation-controls">
                    <button type="button" className="card-nav-arrow" onClick={prevCard} aria-label="Previous program">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <line x1="19" y1="12" x2="5" y2="12"></line>
                        <polyline points="12 19 5 12 12 5"></polyline>
                      </svg>
                    </button>
                    <span className="card-nav-indicator">{currentCardIndex + 1} / {Math.max(1, programCards.length)}</span>
                    <button type="button" className="card-nav-arrow" onClick={nextCard} aria-label="Next program">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                        <polyline points="12 5 19 12 12 19"></polyline>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default Programs
