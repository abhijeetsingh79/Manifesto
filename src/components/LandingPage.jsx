import React from "react";
import { NavLink } from "react-router-dom";
import { useData } from "../context/DataContext";

function LandingPage(){
    const { chiefMinisters } = useData();

    return (
        <>
        <div className="landing">
            <div className="landing_eyebrow">
                <p>KNOW BEFORE YOU VOTE</p>
            </div>

            <div className="landing_headline">
                <p>Every Promise.</p>
                <p>Every Party.</p>
                <p>Every State.</p>
            </div>

            <div className="landing_description">
                <p>ManifestoWatch is a platform to explore, compare and analyse election manifestos from political parties across all 28 states and 8 union territories - in one place, for every Indian voter.</p>
            </div>

            <div className="landing_buttons">
                <NavLink to="/states" className="landing_cta">Explore all states</NavLink>
                <NavLink to="/compare" className="landing_cta landing_cta_alt">Compare Chief Ministers</NavLink>
            </div>

            <div className="landing_stats">
                <div className="landing_stat">
                    <p>28<span>+</span></p>
                    <p>STATES</p>
                </div>

                <div className="landing_stat">
                    <p>100<span>+</span></p>
                    <p>PARTIES</p>
                </div>

                <div className="landing_stat">
                    <p>0<span>₹</span></p>
                    <p>ALWAYS FREE</p>
                </div>
            </div>

            <div className="landing_features">
                <div className="landing_features_intro">
                    <h2 className="landing_features_title">
                        We're Building <em>Something Important</em>
                    </h2>
                    <p>Democracy works best when citizens are informed. We're working hard to bring you a transparent, unbiased, and thorough comparison of what each party is actually promising - so you can hold them accountable.</p>
                </div>

                <div className="landing_cards">
                    <div className="landing_feature">
                        <span className="landing_feature_icon">🗺️</span>
                        <div>
                            <p className="landing_feature_title">State-wise Manifesto Explorer</p>
                            <p className="landing_feature_text">Browse manifestos from every state - filter by region, party, election year, and key issues like education, healthcare, or agriculture.</p>
                        </div>
                    </div>

                    <div className="landing_feature">
                        <span className="landing_feature_icon">⚖️</span>
                        <div>
                            <p className="landing_feature_title">Side-by-Side Party Comparison</p>
                            <p className="landing_feature_text">Compare what BJP, INC, AAP, DMK, TMC and regional parties promise on the same topic - visually, clearly, without bias.</p>
                        </div>
                    </div>

                    <div className="landing_feature">
                        <span className="landing_feature_icon">📊</span>
                        <div>
                            <p className="landing_feature_title">Promise Tracker</p>
                            <p className="landing_feature_text">Track which promises from past manifestos were actually fulfilled. Data-backed accountability for every party in power.</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="landing_states">
                <div className="landing_states_header">
                    <h2 className="landing_states_title">States We're Covering</h2>
                    <span className="landing_states_tag">{chiefMinisters.length} STATES & UTS</span>
                </div>

                <div className="landing_states_grid">
                    {chiefMinisters.map((cm) => (
                        <NavLink key={cm.state_slug} className="landing_state_chip" type="button" to={`/state/${cm.state_slug}`}>
                            {cm.state_name}
                        </NavLink>
                    ))}
                </div>
            </div>
        </div>
        </>
    )
}

export default LandingPage;