const Promo = (props) => {
    const styles = {
        color: "tomato",
    }

    return (
        <div className="Promo-Section">
            <div>
                <h1 style = {styles}>
                    {props.heading}
                </h1>
            </div>
            <div>
                <h2 style = {styles}>
                    {props.subHeading}
                </h2>
            </div>
        </div>
    );
};

export default Promo;