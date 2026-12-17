// Doughnut Economics portrait: City of Oakland, California
// Level scale: <= 0 inside the safe and just space, 1..150 shortfall or overshoot, "NaN" unknown

const JURISDICTIONS = {
    "city_oakland": {
        "name": "City of Oakland",
        "population": "~440,830 (2025)",
        "description": "East Bay city and port on San Francisco Bay, with hills, flatlands and a diverse population, facing deep income, housing and environmental inequities.",
        "ecological": [
            {
                "name": "climate change",
                "level": 143,
                "indicator": "Per capita local (in-boundary) GHG emissions",
                "value": "6.07 t CO2e/person (2,627,604 t total)",
                "year": 2019,
                "target": "2.5 t CO2e/person",
                "context": "2,627,604 t CO2e divided by the 2019 ACS population of 433,044. Transportation is 64% of emissions and buildings and energy 27%. Emissions were 21% below 2005, so the city missed its 2020 goal of 36%; the plan targets 56% below 2005 by 2030. This is the latest city inventory published.",
                "source": "City of Oakland 2019 Greenhouse Gas Inventory (infographic, published 2022)",
                "sourceUrl": "https://www.oaklandca.gov/files/assets/city/v/1/public-works/documents/sustainability/oakland-2019-greenhouse-gas-inventory.pdf",
                "screenshot": "img/city_oakland_climate.png",
                "actions": [
                    "Shift short car trips to transit, walking or cycling (bikeeastbay.org)",
                    "Replace gas appliances with electric ones, with help from BayREN",
                    "Follow progress on the 2030 Equitable Climate Action Plan"
                ]
            },
            {
                "name": "ocean acidification",
                "level": "NaN",
                "indicator": "Marine carbonate status of adjacent bay waters",
                "value": "No city-level measurement available",
                "year": null,
                "target": "Aragonite saturation of 3.0 or higher",
                "context": "Oakland borders San Francisco Bay, but no city-scale aragonite saturation measurement was found. Acidification is monitored, if at all, at bay or coastal scale and is driven by global CO2.",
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
                "value": "0.0007 lb/person (318 lb from 4 facilities)",
                "year": 2024,
                "target": "1 lb/person or less",
                "context": "Only larger facilities in covered sectors report to TRI. It excludes vehicle, port, rail and small-business pollution and legacy soil contamination, so a good score here does not mean West or East Oakland are free of toxic exposure.",
                "source": "EPA Toxics Release Inventory, 2024 basic data file for California",
                "sourceUrl": "https://data.epa.gov/efservice/downloads/tri/mv_tri_basic_download/2024_CA/csv",
                "screenshot": null,
                "actions": [
                    "Take paint, batteries and chemicals to household hazardous waste sites (stopwaste.org)",
                    "Support community monitoring by West Oakland Environmental Indicators Project (woeip.org)"
                ]
            },
            {
                "name": "nitrogen & phosphorus loading",
                "level": "NaN",
                "indicator": "Nutrient loading attributable to the city",
                "value": "No city-level measurement available",
                "year": null,
                "target": "Nitrate-N of 5 mg/L or less in groundwater",
                "context": "Oakland's tap water comes mainly from the Mokelumne River, and nitrate is not listed among detected contaminants in EBMUD's 2025 report, which says little about local nutrient pollution. The relevant pressure is wastewater and runoff to San Francisco Bay, for which no Oakland-only load was found.",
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
                "context": "Average of 12 monthly reports for EBMUD's whole service area of about 1.44 million people, not Oakland alone. It was 64.4 in 2022.",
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
                "level": 3,
                "indicator": "Average annual loss of tree canopy",
                "value": "0.57% of canopy per year (about 275 acres lost 2014-2020)",
                "year": 2020,
                "target": "0.5% per year or less",
                "context": "Canopy fell by about 275 acres to 7,819 acres (21.5% of land) while impervious surface grew by 1,296 acres. Losses were uneven: District 2 went from 15.9% to 13.1% canopy. This is the latest citywide canopy assessment published.",
                "source": "City of Oakland Urban Forest Council District Summary, 2021",
                "sourceUrl": "https://cao-94612.s3.amazonaws.com/documents/Oakland-Council-District-Summary-2022.pdf",
                "screenshot": "img/city_oakland_land.png",
                "actions": [
                    "Help plant and care for trees, especially in low-canopy flatland neighborhoods",
                    "Ask your councilmember to fund the Urban Forest Plan"
                ]
            },
            {
                "name": "biodiversity loss",
                "level": 59,
                "indicator": "Parkland as a share of city area (proxy for protected land)",
                "value": "12.4% (4,157 acres)",
                "year": 2026,
                "target": "30% protected",
                "context": "This is a proxy: parkland includes developed parks and is not the same as land permanently protected for conservation, so true protected habitat is likely lower than this.",
                "source": "Trust for Public Land, 2026 ParkScore Index, Oakland",
                "sourceUrl": "https://parkserve.tpl.org/downloads/pdfs/Oakland_CA.pdf",
                "screenshot": "img/city_oakland_biodiversity.png",
                "actions": [
                    "Join creek and habitat restoration with Friends of Sausal Creek (sausalcreek.org)",
                    "Volunteer with East Bay Regional Park District (ebparks.org)",
                    "Support city parks through Oakland Parks and Recreation Foundation (oaklandparks.org)"
                ]
            },
            {
                "name": "air pollution",
                "level": 35,
                "indicator": "Annual mean PM2.5, average of three Oakland monitors",
                "value": "6.8 µg/m³",
                "year": 2024,
                "target": "5 µg/m³ (WHO guideline)",
                "context": "Annual means were 6.1 (Oakland), 6.4 (Oakland West) and 7.8 (Laney College, beside Interstate 880). A citywide average hides block-level hotspots near freeways, the port and industry.",
                "source": "EPA AirData, Annual Summary by Monitor 2024",
                "sourceUrl": "https://aqs.epa.gov/aqsweb/airdata/annual_conc_by_monitor_2024.zip",
                "screenshot": null,
                "actions": [
                    "Check Spare the Air alerts and avoid wood burning",
                    "Support West Oakland Environmental Indicators Project (woeip.org)"
                ]
            },
            {
                "name": "ozone layer depletion",
                "level": "NaN",
                "indicator": "Local ozone-depleting substance phase-out",
                "value": "No city-level measurement available",
                "year": null,
                "target": "No ozone-depleting emissions",
                "context": "Ozone depletion is managed globally through the Montreal Protocol and no Oakland-scale inventory of ozone-depleting substances was found.",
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
                "value": "20.1% of adults",
                "year": 2023,
                "target": "5% or less",
                "context": "CDC PLACES models this from survey data, so treat it as an estimate. Separately, the Census counts 33,224 of 193,936 Oakland households (17.1%) receiving CalFresh/SNAP in 2025.",
                "source": "CDC PLACES: Local Data for Better Health, Place Data, 2025 release",
                "sourceUrl": "https://data.cdc.gov/resource/eav7-hnsx.json?locationname=Oakland&stateabbr=CA&measureid=FOODINSECU",
                "screenshot": null,
                "actions": [
                    "Volunteer with or donate to Alameda County Community Food Bank (accfb.org)",
                    "If money is tight, ask the Food Bank about CalFresh enrollment help"
                ]
            },
            {
                "name": "health",
                "level": 1,
                "indicator": "Residents without health insurance",
                "value": "5.0% uninsured",
                "year": 2025,
                "target": "5% or less",
                "context": "22,107 of 438,828 civilian noninstitutionalized residents had no health insurance. Among adults aged 18-64 only, CDC PLACES models a higher 10.2% (2023).",
                "source": "U.S. Census Bureau, American Community Survey 2025 1-year, table B27001",
                "sourceUrl": "https://data.census.gov/table/ACSDT1Y2025.B27001?g=160XX00US0653000",
                "screenshot": "img/city_oakland_health.png",
                "actions": [
                    "Check Medi-Cal or Covered California eligibility (coveredca.com)",
                    "Help neighbors renew Medi-Cal coverage before deadlines"
                ]
            },
            {
                "name": "education",
                "level": 11,
                "indicator": "Adults 25+ with a high school diploma or equivalent",
                "value": "84.5%",
                "year": 2025,
                "target": "95%",
                "context": "288,112 of 340,958 adults have at least a high school diploma or GED, while 50.8% hold a bachelor's degree or higher. The gap between those two figures shows how uneven attainment is.",
                "source": "U.S. Census Bureau, American Community Survey 2025 1-year, table B15003",
                "sourceUrl": "https://data.census.gov/table/ACSDT1Y2025.B15003?g=160XX00US0653000",
                "screenshot": "img/city_oakland_education.png",
                "actions": [
                    "Support Oakland Promise college and career programs (oaklandpromise.org)",
                    "Tutor or mentor through an Oakland public school"
                ]
            },
            {
                "name": "income & work",
                "level": 62,
                "indicator": "Residents below the federal poverty line",
                "value": "13.0%",
                "year": 2025,
                "target": "8% or less",
                "context": "56,631 of 436,624 residents are below poverty: 20.1% of Black, 15.0% of Asian, 12.2% of Hispanic or Latino and 7.6% of non-Hispanic white residents. Unemployment in the civilian labor force was 6.1% (15,035 of 247,634).",
                "source": "U.S. Census Bureau, American Community Survey 2025 1-year, table B17001 (race tables B17001B/D/H/I; unemployment B23025)",
                "sourceUrl": "https://data.census.gov/table/ACSDT1Y2025.B17001?g=160XX00US0653000",
                "screenshot": "img/city_oakland_income.png",
                "actions": [
                    "Refer job seekers to training at Rising Sun Center for Opportunity (risingsunopp.org)",
                    "Hire and buy from Oakland businesses that pay a living wage"
                ]
            },
            {
                "name": "housing",
                "level": 52,
                "indicator": "Renter households paying more than 30% of income on rent",
                "value": "45.5% of renters",
                "year": 2025,
                "target": "30% or less",
                "context": "50,370 of 110,699 renter households with a computable ratio are cost-burdened, and 25.1% pay half their income or more. The 2026 point-in-time count found 4,410 unhoused people (about 100 per 10,000 residents), down 19.6% from 2024.",
                "source": "U.S. Census Bureau, American Community Survey 2025 1-year, table B25070; City of Oakland 2026 point-in-time count release",
                "sourceUrl": "https://data.census.gov/table/ACSDT1Y2025.B25070?g=160XX00US0653000",
                "screenshot": "img/city_oakland_housing.png",
                "actions": [
                    "Tenants can get legal help from Centro Legal de la Raza (centrolegal.org)",
                    "Learn your protections through Oakland's Rent Adjustment Program",
                    "Speak up for affordable and supportive housing at City Council"
                ]
            },
            {
                "name": "water & sanitation",
                "level": 0,
                "indicator": "Compliance of city drinking water with state and federal standards",
                "value": "100% (EBMUD met or surpassed every requirement)",
                "year": 2025,
                "target": "100%",
                "context": "EBMUD reports its 2025 drinking water met or surpassed every state and federal public health requirement. None of 53 homes sampled for lead in 2024 exceeded the action level. This covers the utility system, not older plumbing inside individual buildings.",
                "source": "EBMUD 2025 Annual Water Quality Report",
                "sourceUrl": "https://ebmud.com/download_file/force/58148/685?AWQR-2025-WEB-2.pdf=",
                "screenshot": "img/city_oakland_water.png",
                "actions": [
                    "If your home was built before 1986, check for lead plumbing (ebmud.com/lead)",
                    "Run cold water before drinking after it has sat in old pipes"
                ]
            },
            {
                "name": "energy",
                "level": 4,
                "indicator": "Renewable and zero-carbon share of the default community electricity supply",
                "value": "96% (Ava Bright Choice)",
                "year": 2024,
                "target": "100% clean power",
                "context": "Ava Bright Choice was 62% RPS-eligible renewables, 34% large hydro and 4% unspecified power in 2024. This measures cleanliness, not affordability: no current city energy-burden figure was retrieved, and CDC PLACES models 9.4% of adults facing a utility shut-off threat (2023).",
                "source": "California Energy Commission, 2024 Power Content Label, Ava Community Energy",
                "sourceUrl": "https://www.energy.ca.gov/filebrowser/download/9427",
                "screenshot": "img/city_oakland_energy.png",
                "actions": [
                    "Opt up to Ava's Renewable 100 plan (avaenergy.org)",
                    "Get home electrification and efficiency help from BayREN (bayren.org)",
                    "If you struggle with bills, ask your utility about CARE or FERA discounts"
                ]
            },
            {
                "name": "networks",
                "level": 79,
                "indicator": "Households with wired broadband (cable, fiber or DSL)",
                "value": "79.2%",
                "year": 2025,
                "target": "95%",
                "context": "153,665 of 193,936 households have wired broadband. 94.2% have broadband of some type, so many households rely on cellular or satellite service alone.",
                "source": "U.S. Census Bureau, American Community Survey 2025 1-year, table B28002",
                "sourceUrl": "https://data.census.gov/table/ACSDT1Y2025.B28002?g=160XX00US0653000",
                "screenshot": "img/city_oakland_networks.png",
                "actions": [
                    "Support digital access work through #OaklandUndivided (oaklandundivided.org)",
                    "Ask providers about low-income internet plans"
                ]
            },
            {
                "name": "gender equality",
                "level": -1,
                "indicator": "Female-to-male median earnings, full-time year-round workers",
                "value": "95.2% ($80,291 vs $84,358)",
                "year": 2025,
                "target": "95%",
                "context": "Median earnings for women working full-time year-round are 95.2% of men's. This single-year estimate has sampling error and does not capture differences by race, occupation or unpaid care work.",
                "source": "U.S. Census Bureau, American Community Survey 2025 1-year, table B20017",
                "sourceUrl": "https://data.census.gov/table/ACSDT1Y2025.B20017?g=160XX00US0653000",
                "screenshot": "img/city_oakland_gender.png",
                "actions": [
                    "Share pay ranges openly; California requires employers to provide them on request",
                    "Report pay discrimination to the California Labor Commissioner"
                ]
            },
            {
                "name": "social equity",
                "level": 81,
                "indicator": "Household income Gini index",
                "value": "0.521",
                "year": 2025,
                "target": "0.40 or less",
                "context": "Oakland is more unequal than Alameda County (0.488). Median household income was $146,857 for non-Hispanic white households, $92,288 for Hispanic or Latino, $87,087 for Asian and $62,653 for Black households.",
                "source": "U.S. Census Bureau, American Community Survey 2025 1-year, table B19083 (income by race: B19013B/D/H/I)",
                "sourceUrl": "https://data.census.gov/table/ACSDT1Y2025.B19083?g=160XX00US0653000",
                "screenshot": "img/city_oakland_equity.png",
                "actions": [
                    "Give to or join community funds such as East Bay Community Foundation (ebcf.org)",
                    "Take part in city budget hearings and push for equity-focused spending"
                ]
            },
            {
                "name": "political voice",
                "level": 4,
                "indicator": "Registered-voter turnout, November 2024 general election",
                "value": "68.7%",
                "year": 2024,
                "target": "70%",
                "context": "173,416 of 252,413 registered Oakland voters cast ballots, measured on the citywide Measure NN contest. This is a share of registered voters, not of all eligible residents.",
                "source": "Alameda County Registrar of Voters, Statement of Vote, November 5, 2024 (p. 1732)",
                "sourceUrl": "https://acvote.alamedacountyca.gov/acvote-assets/02_election_information/SOV/20241105/Statement%20of%20Vote%20-%20General%20Election.pdf",
                "screenshot": "img/city_oakland_voice.png",
                "actions": [
                    "Register or update your registration (acvote.alamedacountyca.gov)",
                    "Volunteer as a poll worker"
                ]
            },
            {
                "name": "peace & justice",
                "level": 150,
                "indicator": "Violent crimes reported per 1,000 residents",
                "value": "14.9 per 1,000 (6,554 offenses)",
                "year": 2025,
                "target": "4.0 per 1,000 or less",
                "context": "Reported violent crime fell 21.8% from 8,376 offenses in 2024, and homicides fell from 81 to 55, but the total remains above 2019 (5,520). Counts cover the Oakland Police Department; rate uses the 2025 ACS population of 440,830.",
                "source": "California DOJ OpenJustice, Crimes and Clearances 1985-2025",
                "sourceUrl": "https://data-openjustice.doj.ca.gov/sites/default/files/dataset/2026-07/Crimes_and_Clearances_with_Arson-1985-2025.csv",
                "screenshot": null,
                "actions": [
                    "Support violence-intervention work by Youth ALIVE! (youthalive.org)",
                    "Follow and comment on Oakland Department of Violence Prevention funding"
                ]
            }
        ]
    }
};
