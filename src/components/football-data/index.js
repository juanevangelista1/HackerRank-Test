import React from "react";
import "./index.css";
const classNames = require('classnames');


export default function FootballMatchesData() {
	let [selectedYear, setSelectedYear] = React.useState(null);

	let onclick = (year) => {
		setSelectedYear(year);
	}

	let years = [2011, 2012, 2013, 2014, 2015, 2016, 2017];

	return (
		<div className="layout-row">
			<div className="section-title">Select Year</div>
			<ul className="sidebar" data-testid="year-list">
				{years.map((year) => {
					return (
						<li className={
							classNames({
								'sidebar-item': true,
								'active': selectedYear === year
							})
						}
							onClick={()=> onclick(year)}
							key={year}>
							<a>{year}</a>
						</li>
					)
				})}
			</ul>

			<section className="content">
				<section>
					<div className="total-matches" data-testid="total-matches"></div>

					<ul className="mr-20 matches styled" data-testid="match-list">
						<li className="slide-up-fade-in"> </li>
					</ul>
				</section>

				<div data-testid="no-result" className="slide-up-fade-in no-result"></div>
			</section>
		</div>
	);
}