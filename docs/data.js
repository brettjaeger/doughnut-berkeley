// Doughnut Economics portrait: City of Berkeley, California
// Level scale: <= 0 inside the safe and just space, 1..150 shortfall or overshoot, "NaN" unknown

const JURISDICTIONS = {
    "city_berkeley": {
        "name": "City of Berkeley",
        "population": "~121,919 (2025)",
        "description": "East Bay university city on San Francisco Bay, home to UC Berkeley, with high education and clean power but steep housing costs, wide income gaps and freeway air pollution in West Berkeley.",
        "ecological": [
            {
                "name": "climate change",
                "level": 46,
                "indicator": "Per capita community-wide GHG emissions",
                "value": "3.64 t CO2e/person (432,806 t total)",
                "year": 2023,
                "target": "2.5 t CO2e/person",
                "context": "432,806 t CO2e divided by the 2023 ACS population of 118,962. Transportation is 58% of emissions and buildings 39%. Emissions are 41% below 2000 even with 16% population growth. UC Berkeley and Berkeley Lab are outside the city inventory.",
                "source": "City of Berkeley, Climate Action Plan and Resilience Update, April 15, 2025 (Attachment 1: 2022 and 2023 GHG inventory)",
                "sourceUrl": "https://berkeleyca.gov/sites/default/files/documents/2025-04-15%20Item%2023%20Climate%20Action%20Plan%20and%20Resilience%20Update_0.pdf",
                "screenshot": "img/city_berkeley_climate.png",
                "actions": [
                    "Shift short car trips to walking, cycling or AC Transit (bikeeastbay.org)",
                    "Replace gas appliances with electric ones, with help from BayREN (bayren.org)",
                    "Follow Berkeley's Climate Action Plan updates to City Council"
                ]
            },
            {
                "name": "ocean acidification",
                "level": "NaN",
                "indicator": "Marine carbonate status of adjacent bay waters",
                "value": "No city-level measurement available",
                "year": null,
                "target": "Aragonite saturation of 3.0 or higher",
                "context": "Berkeley's waterfront faces San Francisco Bay, but no city-scale aragonite saturation measurement was found. Acidification is monitored, if at all, at bay or coastal scale and is driven by global CO2.",
                "source": "No city-level source identified",
                "sourceUrl": "",
                "screenshot": null,
                "actions": [
                    "Cut fossil fuel use, the root driver of acidification",
                    "Support bay habitat restoration with Save The Bay (savesfbay.org)"
                ]
            },
            {
                "name": "chemical pollution",
                "level": -50,
                "indicator": "Toxic chemical releases reported to EPA TRI, per resident",
                "value": "0.0006 lb/person (74 lb from 1 facility)",
                "year": 2024,
                "target": "1 lb/person or less",
                "context": "One Berkeley facility reported to TRI in 2024: Electro-Coatings of California, which sent 74 lb of lead compounds off-site for disposal and reported no on-site releases. TRI only covers larger facilities in covered sectors and excludes freeway, rail and small-business pollution and legacy soil contamination in West Berkeley.",
                "source": "EPA Toxics Release Inventory, 2024 basic data file for California",
                "sourceUrl": "https://data.epa.gov/efservice/downloads/tri/mv_tri_basic_download/2024_CA/csv",
                "screenshot": null,
                "actions": [
                    "Take paint, batteries and chemicals to household hazardous waste sites (stopwaste.org)",
                    "Report illegal dumping and spills to Berkeley 311"
                ]
            },
            {
                "name": "nitrogen & phosphorus loading",
                "level": "NaN",
                "indicator": "Nutrient loading attributable to the city",
                "value": "No city-level measurement available",
                "year": null,
                "target": "Nitrate-N of 5 mg/L or less in groundwater",
                "context": "Berkeley's tap water comes mainly from the Mokelumne River through EBMUD, and nitrate is not listed among detected contaminants in the 2025 report, which says little about local nutrient pollution. The relevant pressure is wastewater and runoff to the bay, for which no Berkeley-only load was found.",
                "source": "EBMUD 2025 Annual Water Quality Report (no city nutrient load found)",
                "sourceUrl": "https://ebmud.com/download_file/force/58148/685?AWQR-2025-WEB-2.pdf=",
                "screenshot": null,
                "actions": [
                    "Keep fertilizer and pet waste out of storm drains",
                    "Support bay water-quality work by Save The Bay"
                ]
            },
            {
                "name": "freshwater withdrawals",
                "level": 16,
                "indicator": "Residential water use per person per day (EBMUD service area)",
                "value": "62 gallons/person/day",
                "year": 2025,
                "target": "55 gallons/person/day",
                "context": "Average of 12 monthly reports for EBMUD's whole service area of about 1.44 million people, not Berkeley alone. It was 64.4 in 2022. No Berkeley-only residential figure was found.",
                "source": "California State Water Resources Control Board, urban water supplier supply and demand data",
                "sourceUrl": "https://data.ca.gov/dataset/urws-conservation-supply-demand",
                "screenshot": null,
                "actions": [
                    "Use EBMUD conservation rebates and water audits (ebmud.com/water/conservation-and-rebates)",
                    "Replace thirsty lawn with drought-tolerant planting and fix leaks"
                ]
            },
            {
                "name": "land conversion",
                "level": "NaN",
                "indicator": "Average annual loss of tree canopy",
                "value": "No city-level measurement available",
                "year": null,
                "target": "0.5% per year or less",
                "context": "No Berkeley canopy change assessment was found. The city's urban forestry program maps current canopy and open street-tree planting sites to target low-canopy, lower-income and historically redlined areas, but publishes no change over time. Searched berkeleyca.gov urban forestry materials and USDA Forest Service urban canopy studies.",
                "source": "City of Berkeley, Urban Forestry presentation to the Energy Commission, March 27, 2024 (no canopy change figure)",
                "sourceUrl": "https://berkeleyca.gov/sites/default/files/legislative-body-meeting-attachments/2024-03-27_ECC_Item%207_Urban%20Forestry%20Presentation_LATE%20COMMUNICATION%20%28reduced%29.pdf",
                "screenshot": null,
                "actions": [
                    "Request a free street tree through Berkeley 311",
                    "Ask the city to publish a citywide canopy change assessment"
                ]
            },
            {
                "name": "biodiversity loss",
                "level": "NaN",
                "indicator": "Parkland or protected land as a share of city area",
                "value": "No city-level measurement available",
                "year": null,
                "target": "30% protected",
                "context": "Berkeley is not in the Trust for Public Land ParkScore index used for Oakland, and no city publication giving total park or protected acreage as a share of city land was found. Large protected areas such as Tilden Regional Park lie mostly outside city limits.",
                "source": "No city-level source identified",
                "sourceUrl": "",
                "screenshot": null,
                "actions": [
                    "Join creek restoration with Friends of Five Creeks (fivecreeks.org)",
                    "Volunteer with East Bay Regional Park District (ebparks.org)"
                ]
            },
            {
                "name": "air pollution",
                "level": 96,
                "indicator": "Annual mean PM2.5 at the Berkeley Aquatic Park monitor",
                "value": "9.8 µg/m³",
                "year": 2024,
                "target": "5 µg/m³ (WHO guideline)",
                "context": "Berkeley's only PM2.5 monitor sits at Aquatic Park beside Interstate 80, a near-road site that reads higher than most of the city: Oakland's three monitors averaged 6.8. The 9.8 figure is the mean of hourly readings, which EPA marks complete; the daily-sample annual statistic (9.8) is flagged incomplete.",
                "source": "EPA AirData, Annual Summary by Monitor 2024 (site 06-001-0013)",
                "sourceUrl": "https://aqs.epa.gov/aqsweb/airdata/annual_conc_by_monitor_2024.zip",
                "screenshot": null,
                "actions": [
                    "Check Spare the Air alerts and avoid wood burning (sparetheair.org)",
                    "Use HEPA filtration in homes and schools near I-80"
                ]
            },
            {
                "name": "ozone layer depletion",
                "level": "NaN",
                "indicator": "Local ozone-depleting substance phase-out",
                "value": "No city-level measurement available",
                "year": null,
                "target": "No ozone-depleting emissions",
                "context": "Ozone depletion is managed globally through the Montreal Protocol and no Berkeley-scale inventory of ozone-depleting substances was found.",
                "source": "No city-level source identified",
                "sourceUrl": "",
                "screenshot": null,
                "actions": [
                    "Have old refrigerators and air conditioners recycled by certified handlers"
                ]
            }
        ],
        "social": [
            {
                "name": "food",
                "level": 150,
                "indicator": "Adults reporting food insecurity in the past 12 months (age-adjusted, modeled)",
                "value": "12.7% of adults",
                "year": 2023,
                "target": "5% or less",
                "context": "CDC PLACES models this from survey data (95% interval 11.1 to 14.3%), so treat it as an estimate. Separately, the Census counts 7,504 of 53,068 Berkeley households (14.1%) receiving CalFresh/SNAP in 2025.",
                "source": "CDC PLACES: Local Data for Better Health, Place Data, 2025 release",
                "sourceUrl": "https://data.cdc.gov/resource/eav7-hnsx.json?locationname=Berkeley&stateabbr=CA&measureid=FOODINSECU",
                "screenshot": null,
                "actions": [
                    "Volunteer with or donate to Berkeley Food Network (berkeleyfoodnetwork.org)",
                    "If money is tight, ask Alameda County Community Food Bank about CalFresh help (accfb.org)"
                ]
            },
            {
                "name": "health",
                "level": -63,
                "indicator": "Residents without health insurance",
                "value": "1.8% uninsured",
                "year": 2025,
                "target": "5% or less",
                "context": "2,243 of 121,676 civilian noninstitutionalized residents had no coverage. Student health plans help keep the rate low.",
                "source": "U.S. Census Bureau, American Community Survey 2025 1-year, table B27001",
                "sourceUrl": "https://data.census.gov/table/ACSDT1Y2025.B27001?g=160XX00US0606000",
                "screenshot": "img/city_berkeley_health.png",
                "actions": [
                    "Get free enrollment help for Covered California or Medi-Cal (coveredca.com)",
                    "Support Berkeley's public health clinics through the city budget"
                ]
            },
            {
                "name": "education",
                "level": -3,
                "indicator": "Adults 25+ with a high school diploma or equivalent",
                "value": "97.7%",
                "year": 2025,
                "target": "95%",
                "context": "73,837 of 75,575 adults 25 and older have at least a high school diploma. Graduate and professional degrees are common, reflecting the university.",
                "source": "U.S. Census Bureau, American Community Survey 2025 1-year, table S1501",
                "sourceUrl": "https://data.census.gov/table/ACSST1Y2025.S1501?g=160XX00US0606000",
                "screenshot": "img/city_berkeley_education.png",
                "actions": [
                    "Tutor or mentor with Berkeley Public Schools Fund programs (berkeleypublicschoolsfund.org)",
                    "Support adult learners at Berkeley Adult School"
                ]
            },
            {
                "name": "income & work",
                "level": 134,
                "indicator": "Residents below the federal poverty line",
                "value": "18.7%",
                "year": 2025,
                "target": "8% or less",
                "context": "20,559 of 109,704 residents are below poverty, but 14,335 of them are aged 18 to 24, mostly students. Excluding that age group, the rate is 7.3% (6,224 of 84,711). Unemployment in the civilian labor force was 5.7% (3,796 of 66,201).",
                "source": "U.S. Census Bureau, American Community Survey 2025 1-year, table B17001 (unemployment B23025)",
                "sourceUrl": "https://data.census.gov/table/ACSDT1Y2025.B17001?g=160XX00US0606000",
                "screenshot": "img/city_berkeley_income.png",
                "actions": [
                    "Hire and buy from Berkeley businesses that pay a living wage",
                    "Refer job seekers to training at Rising Sun Center for Opportunity (risingsunopp.org)"
                ]
            },
            {
                "name": "water & sanitation",
                "level": 0,
                "indicator": "Compliance of city drinking water with state and federal standards",
                "value": "100% (EBMUD met or surpassed every requirement)",
                "year": 2025,
                "target": "100%",
                "context": "EBMUD, which serves Berkeley, reports its 2025 drinking water met or surpassed every state and federal public health requirement. None of 53 homes sampled for lead in 2024 exceeded the action level. This covers the utility system, not older plumbing inside individual buildings.",
                "source": "EBMUD 2025 Annual Water Quality Report",
                "sourceUrl": "https://ebmud.com/download_file/force/58148/685?AWQR-2025-WEB-2.pdf=",
                "screenshot": "img/city_berkeley_water.png",
                "actions": [
                    "If your home was built before 1986, check for lead plumbing (ebmud.com/lead)",
                    "Run cold water before drinking after it has sat in old pipes"
                ]
            },
            {
                "name": "energy",
                "level": 0,
                "indicator": "Renewable and zero-carbon share of community electricity (weighted by Ava enrollment)",
                "value": "About 99.5% (88% of accounts on 100% renewable)",
                "year": 2025,
                "target": "100% clean power",
                "context": "Berkeley made Ava's Renewable 100 (100% wind and solar) the default in 2022. As of February 2025, 88% of 54,338 accounts were on Renewable 100 and 12% on Bright Choice (96% renewable and zero-carbon in 2024), so the weighted share is about 99.5%. Weighting is by accounts, not kWh. Only 41% of CARE low-income households are on Renewable 100, and this does not measure affordability.",
                "source": "City of Berkeley, Climate Action Plan and Resilience Update, April 15, 2025 (p. 11); CEC 2024 Power Content Label, Ava",
                "sourceUrl": "https://berkeleyca.gov/sites/default/files/documents/2025-04-15%20Item%2023%20Climate%20Action%20Plan%20and%20Resilience%20Update_0.pdf",
                "screenshot": "img/city_berkeley_energy.png",
                "actions": [
                    "Stay on or switch to Ava's Renewable 100 plan (avaenergy.org)",
                    "Get home electrification and efficiency help from BayREN (bayren.org)",
                    "If you struggle with bills, ask your utility about CARE or FERA discounts"
                ]
            },
            {
                "name": "networks",
                "level": 40,
                "indicator": "Households with wired broadband (cable, fiber or DSL)",
                "value": "87.0%",
                "year": 2025,
                "target": "95%",
                "context": "46,187 of 53,068 households have cable, fiber or DSL service. 95.8% have some internet subscription, including cellular-only plans.",
                "source": "U.S. Census Bureau, American Community Survey 2025 1-year, table B28002",
                "sourceUrl": "https://data.census.gov/table/ACSDT1Y2025.B28002?g=160XX00US0606000",
                "screenshot": "img/city_berkeley_networks.png",
                "actions": [
                    "Help neighbors sign up for low-cost internet plans",
                    "Use free internet and devices at Berkeley Public Library"
                ]
            },
            {
                "name": "housing",
                "level": 106,
                "indicator": "Renter households paying more than 30% of income on rent",
                "value": "61.7% of renters",
                "year": 2025,
                "target": "30% or less",
                "context": "17,402 of 28,202 renter households with a computable ratio are cost-burdened, and 40.2% pay half their income or more. Student households with little reported income inflate this figure.",
                "source": "U.S. Census Bureau, American Community Survey 2025 1-year, table B25070",
                "sourceUrl": "https://data.census.gov/table/ACSDT1Y2025.B25070?g=160XX00US0606000",
                "screenshot": "img/city_berkeley_housing.png",
                "actions": [
                    "Learn your protections through the Berkeley Rent Stabilization Board (rentboard.berkeleyca.gov)",
                    "Tenants can get legal help from East Bay Community Law Center (ebclc.org)",
                    "Speak up for affordable housing at City Council"
                ]
            },
            {
                "name": "gender equality",
                "level": -8,
                "indicator": "Female-to-male median earnings, full-time year-round workers",
                "value": "96.9% ($97,829 vs $100,915)",
                "year": 2025,
                "target": "95%",
                "context": "Women working full-time year-round earned 96.9 cents per dollar earned by men. Across all workers, including part-time, the medians are $37,508 for women and $52,358 for men.",
                "source": "U.S. Census Bureau, American Community Survey 2025 1-year, table B20017",
                "sourceUrl": "https://data.census.gov/table/ACSDT1Y2025.B20017?g=160XX00US0606000",
                "screenshot": "img/city_berkeley_gender.png",
                "actions": [
                    "Support pay transparency and fair scheduling at local employers",
                    "Back affordable child care in Berkeley"
                ]
            },
            {
                "name": "social equity",
                "level": 101,
                "indicator": "Household income Gini index",
                "value": "0.551",
                "year": 2025,
                "target": "0.40 or less",
                "context": "Berkeley's Gini of 0.551 (margin ±0.025) is well above the 0.40 alert level. Student households with low reported incomes push this up.",
                "source": "U.S. Census Bureau, American Community Survey 2025 1-year, table B19083",
                "sourceUrl": "https://data.census.gov/table/ACSDT1Y2025.B19083?g=160XX00US0606000",
                "screenshot": "img/city_berkeley_equity.png",
                "actions": [
                    "Follow the City of Berkeley's equity work at City Council",
                    "Support permanently affordable co-op housing through the Bay Area Community Land Trust"
                ]
            },
            {
                "name": "political voice",
                "level": -33,
                "indicator": "Registered-voter turnout, November 2024 general election",
                "value": "79.8%",
                "year": 2024,
                "target": "70%",
                "context": "59,268 of 74,293 registered Berkeley voters cast ballots, measured on the citywide Mayor contest. This is a share of registered voters, not of all eligible residents.",
                "source": "Alameda County Registrar of Voters, Statement of Vote, November 5, 2024 (p. 816)",
                "sourceUrl": "https://acvote.alamedacountyca.gov/acvote-assets/02_election_information/SOV/20241105/Statement%20of%20Vote%20-%20General%20Election.pdf",
                "screenshot": "img/city_berkeley_voice.png",
                "actions": [
                    "Register or update your registration (acvote.alamedacountyca.gov)",
                    "Volunteer as a poll worker"
                ]
            },
            {
                "name": "peace & justice",
                "level": 58,
                "indicator": "Violent crimes reported per 1,000 residents",
                "value": "6.3 per 1,000 (770 offenses)",
                "year": 2025,
                "target": "4.0 per 1,000 or less",
                "context": "Counts cover the Berkeley Police Department; the rate uses the 2025 ACS population of 121,919. UC Berkeley Police reported a further 53 violent crimes on campus (6.8 per 1,000 combined). Robberies fell from 219 to 152 but aggravated assaults rose from 470 to 536 since 2024.",
                "source": "California DOJ OpenJustice, Crimes and Clearances 1985-2025",
                "sourceUrl": "https://data-openjustice.doj.ca.gov/sites/default/files/dataset/2026-07/Crimes_and_Clearances_with_Arson-1985-2025.csv",
                "screenshot": null,
                "actions": [
                    "Follow the Berkeley Police Accountability Board",
                    "Learn about Berkeley's Specialized Care Unit for mental health crisis response"
                ]
            }
        ]
    }
};
