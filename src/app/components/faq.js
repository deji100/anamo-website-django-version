"use client"

import { useState } from "react";
import Link from "next/link";
import { FaPlusSquare } from "react-icons/fa";
import SlideX from "../animations/slideX";
import { faqs } from "./faq-data";

const Faq = ({ question, answer, styles }) => {
    const [toggle, setToggle] = useState(false)

    return (
        <div className={styles.faq}>
            <h3 className={styles.question} onClick={() => setToggle(prev => !prev)}>{question}<FaPlusSquare className={toggle ? `${styles.icon} ${styles.active}` : styles.icon} />
            </h3>
            <div className={toggle ? `${styles.answer} ${styles.active}` : styles.answer}>{answer}</div>
        </div>
    )
}

const FAQS = ({ styles }) => {
    return (
        <div className={styles.faqs} id="faq">
            <div className={styles.inner}>
                <div className={styles.title_desc}>
                    <SlideX direction={"right"}>
                        <h2>Frequently Asked Questions</h2>
                    </SlideX>
                    <SlideX>
                        <p>{"Have suggestions to improve our content or services? Contact us, and we’ll do our best to accommodate!"} <Link href="/contact" style={{ color: "#CC0001" }}>Contact Anamo</Link></p>
                    </SlideX>
                </div>
                <div className={styles.faqs_list}>
                    <div className={styles.faq_list}>
                        {faqs.slice(0, 2).map((faq) => (
                            <Faq key={faq.question} question={faq.question} answer={faq.answer} styles={styles} />
                        ))}
                    </div>
                    <div className={styles.faq_list}>
                        {faqs.slice(2).map((faq) => (
                            <Faq key={faq.question} question={faq.question} answer={faq.answer} styles={styles} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default FAQS