function Footer() {
    const presentDate = new Date();
    const year = presentDate.getFullYear();

    return(
        <div>
            &copy; {year}. All rights reserved.
        </div>
    );
}

export default Footer