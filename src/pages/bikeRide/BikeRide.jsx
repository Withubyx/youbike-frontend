import './BikeRide.css'
import {useParams} from "react-router-dom";
import {useEffect, useState} from "react";
import axios from "axios";
import {youBikeApiBaseUrl} from "../../config/configuration.js";
import {
    transformCountryCodeEnumToScreenFormat,
    transformDateTimeToScreenFormat,
    transformDistanceToScreenFormat,
    transformSpeedEnumToScreenFormat,
    transformSurfaceTypeEnumToScreenFormat
} from "../../helpers/transformToScreenFormat.js";

function BikeRide() {
    const {bikeRideId} = useParams();
    const [bikeRide, setBikeRide] = useState(null);
    const [errorMessage, setErrorMessage] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        async function fetchBikeRideData() {
            setErrorMessage("")
            try {
                const result = await axios.get(`${youBikeApiBaseUrl}/bike-rides/${bikeRideId}`,
                    {signal: controller.signal});
                setBikeRide(result.data)
            } catch (e) {
                console.error(e);
                setErrorMessage("Error getting bike ride data")
            }
        }
        fetchBikeRideData()

        return function cleanup() {
            controller.abort();
        }
    },[bikeRideId]);

    return (
        <main className="outer-container">
            <div className="inner-container-center bike-ride-page">
                {bikeRide
                    ? <>
                        {bikeRide.organizerName
                            ? <h1>{bikeRide.organizerName}'s bike ride</h1>
                            : <h1>Bike Ride</h1>
                        }
                        <h2>Title</h2>
                        <p>{bikeRide.title}</p>
                        <h2>Date & Time</h2>
                        <p>{transformDateTimeToScreenFormat(bikeRide.startDateTime)}</p>
                        <h2>Distance</h2>
                        <p>{transformDistanceToScreenFormat(bikeRide.distance)}</p>
                        <h2>Speed</h2>
                        <p>{transformSpeedEnumToScreenFormat(bikeRide.speed)}</p>
                        {bikeRide.surfaceTypes && bikeRide.surfaceTypes.length > 0 && (
                            <>
                                <h2>Surfaces</h2>
                                {bikeRide.surfaceTypes.map(surface => (
                                    <p>{transformSurfaceTypeEnumToScreenFormat(surface)}</p>
                                ))}
                            </>
                        )}
                        {bikeRide.description && (
                            <>
                                <h2>Description</h2>
                                <p>{bikeRide.description}</p>
                            </>
                        )}
                        <h2>Country</h2>
                        <p>{transformCountryCodeEnumToScreenFormat(bikeRide.addressLocation.countryCode)}</p>
                        <h2>City</h2>
                        <p>{bikeRide.addressLocation.city}</p>
                        <h2>Street</h2>
                        <p>{bikeRide.addressLocation.street}</p>
                        <h2>House number</h2>
                        <p>{bikeRide.addressLocation.houseNumber}</p>
                    </>
                    : <h1 className="h1-bike-ride-page">Getting Bike Ride Data...</h1>
                }
                {errorMessage && <p className="error-message">{errorMessage}</p>}
            </div>
        </main>
    )
}

export default BikeRide
