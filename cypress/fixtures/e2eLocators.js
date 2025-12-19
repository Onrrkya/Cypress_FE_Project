export default {
    homePage: {
        cookieInfoBar: "//div[@id='cookie-law-info-bar']",
        cookieAcceptButton: "//a[@id='wt-cli-accept-all-btn']",
        headerNavigation: "header#navigation",
        headerTop: "//div[@class='header-top']",
        mainLayout: "main.flexible-layout",
        footerDefault: "footer#footer",
        heroTitle: "h1", 
        cookieAcceptAll: "button#accept-all",
    },
    careersPage: {
        seeAllQAJobsButton: "//a[text()='See all QA jobs']",
        locationDropBox: "select#filter-by-location",
        departmentDropBox: "select#filter-by-department",
        firstJobCardTitle: "(//div[@class='position-list-item-wrapper bg-light']//p)[1]",
        firstJobCardDepartment: "(//div[@class='position-list-item-wrapper bg-light']//span)[1]",
        firstJobCardLocation: "(//div[@class='position-list-item-wrapper bg-light']//div)[1]",
        firstJobCardViewRoleButton: "(//div[@class='position-list-item-wrapper bg-light']//a[text()='View Role'])[1]"
    },
    jobApplicationPage: {
        topApplyButton: "(//a[text()='Apply for this job'])[1]"
    }
}
