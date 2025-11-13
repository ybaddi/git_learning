

const AppRoutes = () =>{}
    return (
        <Routes>
            // <Route path="/" element={<Home></Home>} />
            <Route path="/personne" element={<Personne/>} />
            <Route path="/personne/:id" element={<PersonneDatails />} />
        </Routes>
    );
};

export default AppRoutes