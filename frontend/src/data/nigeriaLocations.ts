/**
 * Nigerian states and their major cities/towns.
 * Used by the organization registration form to drive the state and city dropdowns.
 */
export type NigeriaState = {
  state: string;
  cities: string[];
};

export const NIGERIA_LOCATIONS: NigeriaState[] = [
  {
    state: 'Abia',
    cities: ['Aba', 'Umuahia', 'Arochukwu', 'Ohafia', 'Bende', 'Isuikwuato', 'Obingwa', 'Osisioma', 'Umunneochi', 'Ikwuano', 'Ukwa'],
  },
  {
    state: 'Adamawa',
    cities: ['Yola', 'Jimeta', 'Mubi', 'Numan', 'Ganye', 'Michika', 'Madagali', 'Hong', 'Gombi', 'Song', 'Mayo-Belwa'],
  },
  {
    state: 'Akwa Ibom',
    cities: ['Uyo', 'Eket', 'Ikot Ekpene', 'Oron', 'Abak', 'Itu', 'Etinan', 'Ikot Abasi', 'Ini', 'Mkpat Enin', 'Ibesikpo Asutan'],
  },
  {
    state: 'Anambra',
    cities: ['Awka', 'Onitsha', 'Nnewi', 'Ekwulobia', 'Ihiala', 'Umunze', 'Atani', 'Obosi', 'Ozubulu', 'Agulu'],
  },
  {
    state: 'Bauchi',
    cities: ['Bauchi', 'Azare', 'Misau', 'Ningi', 'Tafawa Balewa', 'Dass', 'Katagum', 'Jama\u2019are', 'Alkaleri', 'Darazo'],
  },
  {
    state: 'Bayelsa',
    cities: ['Yenagoa', 'Ogbia', 'Sagbama', 'Brass', 'Nembe', 'Amassoma', 'Kaiama', 'Opolo', 'Twon-Brass', 'Otuoke'],
  },
  {
    state: 'Benue',
    cities: ['Makurdi', 'Gboko', 'Otukpo', 'Katsina-Ala', 'Vandeikya', 'Aliade', 'Adikpo', 'Zaki Biam', 'Lessel', 'Buruku'],
  },
  {
    state: 'Borno',
    cities: ['Maiduguri', 'Bama', 'Biu', 'Damboa', 'Gwoza', 'Kukawa', 'Monguno', 'Mafa', 'Konduga', 'Askira'],
  },
  {
    state: 'Cross River',
    cities: ['Calabar', 'Ugep', 'Ikom', 'Ogoja', 'Obudu', 'Obanliku', 'Akamkpa', 'Obubra', 'Yala', 'Biase', 'Bekwarra'],
  },
  {
    state: 'Delta',
    cities: ['Asaba', 'Warri', 'Sapele', 'Effurun', 'Ughelli', 'Agbor', 'Abraka', 'Kwale', 'Oleh', 'Burutu', 'Patani', 'Oghara'],
  },
  {
    state: 'Ebonyi',
    cities: ['Abakaliki', 'Afikpo', 'Onueke', 'Ishieke', 'Uburu', 'Iboko', 'Ezzamgbo', 'Ogbaga', 'Nkalagu', 'Amasiri'],
  },
  {
    state: 'Edo',
    cities: ['Benin City', 'Auchi', 'Ekpoma', 'Uromi', 'Igarra', 'Irrua', 'Fugar', 'Sabongida-Ora', 'Okada', 'Uselu'],
  },
  {
    state: 'Ekiti',
    cities: ['Ado-Ekiti', 'Ikere-Ekiti', 'Oye-Ekiti', 'Ikole-Ekiti', 'Ijero-Ekiti', 'Efon-Alaaye', 'Emure-Ekiti', 'Aramoko-Ekiti', 'Otun-Ekiti', 'Ise-Ekiti'],
  },
  {
    state: 'Enugu',
    cities: ['Enugu', 'Nsukka', 'Oji River', 'Awgu', 'Udi', 'Agbani', 'Amokwe', 'Emene', 'Nike', 'Obollo-Afor'],
  },
  {
    state: 'FCT',
    cities: ['Abuja', 'Garki', 'Wuse', 'Maitama', 'Kubwa', 'Gwagwalada', 'Kuje', 'Abaji', 'Bwari', 'Lugbe', 'Karu'],
  },
  {
    state: 'Gombe',
    cities: ['Gombe', 'Kaltungo', 'Bajoga', 'Billiri', 'Dukku', 'Nafada', 'Funakaye', 'Akko', 'Deba', 'Kwami'],
  },
  {
    state: 'Imo',
    cities: ['Owerri', 'Okigwe', 'Orlu', 'Mbaise', 'Oguta', 'Nkwerre', 'Ideato', 'Obowo', 'Ehime-Mbano', 'Ikeduru', 'Mbaitoli'],
  },
  {
    state: 'Jigawa',
    cities: ['Dutse', 'Hadejia', 'Gumel', 'Birnin Kudu', 'Kazaure', 'Ringim', 'Babura', 'Gwaram', 'Mallam Madori', 'Jahun'],
  },
  {
    state: 'Kaduna',
    cities: ['Kaduna', 'Zaria', 'Kafanchan', 'Zonkwa', 'Kagoro', 'Birnin Gwari', 'Chikun', 'Soba', 'Kachia', 'Ikara'],
  },
  {
    state: 'Kano',
    cities: ['Kano', 'Dala', 'Fagge', 'Gwale', 'Nassarawa', 'Tarauni', 'Kumbotso', 'Ungogo', 'Warawa', 'Dawakin Kudu', 'Rano'],
  },
  {
    state: 'Katsina',
    cities: ['Katsina', 'Daura', 'Funtua', 'Malumfashi', 'Dutsin-Ma', 'Kankia', 'Baure', 'Musawa', 'Safana', 'Ingawa'],
  },
  {
    state: 'Kebbi',
    cities: ['Birnin Kebbi', 'Argungu', 'Yauri', 'Zuru', 'Bagudo', 'Jega', 'Bunza', 'Kalgo', 'Aliero', 'Maiyama'],
  },
  {
    state: 'Kogi',
    cities: ['Lokoja', 'Okene', 'Ajaokuta', 'Idah', 'Ankpa', 'Dekina', 'Kabba', 'Isanlu', 'Obajana', 'Koton-Karfe', 'Egbe'],
  },
  {
    state: 'Kwara',
    cities: ['Ilorin', 'Offa', 'Omu-Aran', 'Kaiama', 'Jebba', 'Erin-Ile', 'Patigi', 'Lafiagi', 'Iloffa', 'Oro'],
  },
  {
    state: 'Lagos',
    cities: ['Ikeja', 'Lekki', 'Victoria Island', 'Ikoyi', 'Surulere', 'Yaba', 'Mushin', 'Oshodi', 'Isolo', 'Festac', 'Ikorodu', 'Badagry', 'Epe', 'Apapa', 'Ajah', 'Agege', 'Alimosho', 'Kosofe'],
  },
  {
    state: 'Nasarawa',
    cities: ['Lafia', 'Keffi', 'Akwanga', 'Karu', 'Nasarawa', 'Doma', 'Wamba', 'Obi', 'Toto', 'Nassarawa Eggon'],
  },
  {
    state: 'Niger',
    cities: ['Minna', 'Bida', 'Suleja', 'Kontagora', 'Zungeru', 'Lapai', 'Mokwa', 'Agaie', 'Kuta', 'Paiko', 'Bosso', 'Chanchaga'],
  },
  {
    state: 'Ogun',
    cities: ['Abeokuta', 'Sagamu', 'Ijebu-Ode', 'Ota', 'Ilaro', 'Ijebu-Igbo', 'Idi-Iroko', 'Ayetoro', 'Owode', 'Odeda', 'Ewekoro'],
  },
  {
    state: 'Ondo',
    cities: ['Akure', 'Ondo', 'Owo', 'Ikare-Akoko', 'Okitipupa', 'Akungba-Akoko', 'Ile-Oluji', 'Ore', 'Idanre', 'Oka-Akoko'],
  },
  {
    state: 'Osun',
    cities: ['Osogbo', 'Ile-Ife', 'Ilesa', 'Ede', 'Ikirun', 'Ila-Orangun', 'Iwo', 'Ejigbo', 'Ipetumodu', 'Ode-Omu', 'Igbajo'],
  },
  {
    state: 'Oyo',
    cities: ['Ibadan', 'Ogbomoso', 'Oyo', 'Iseyin', 'Saki', 'Eruwa', 'Igboho', 'Kishi', 'Igbeti', 'Lalupon', 'Omi-Adio'],
  },
  {
    state: 'Plateau',
    cities: ['Jos', 'Bukuru', 'Pankshin', 'Barkin Ladi', 'Mangu', 'Shendam', 'Langtang', 'Vom', 'Bassa', 'Riyom'],
  },
  {
    state: 'Rivers',
    cities: ['Port Harcourt', 'Bonny', 'Eleme', 'Okrika', 'Onne', 'Igwuruta', 'Omoku', 'Ahoada', 'Degema', 'Opobo', 'Buguma', 'Isiokpo'],
  },
  {
    state: 'Sokoto',
    cities: ['Sokoto', 'Wamako', 'Bodinga', 'Tambuwal', 'Illela', 'Gwadabawa', 'Rabah', 'Kware', 'Silame', 'Binji'],
  },
  {
    state: 'Taraba',
    cities: ['Jalingo', 'Wukari', 'Bali', 'Takum', 'Serti', 'Mutum Biyu', 'Zing', 'Lau', 'Karim Lamido', 'Gembu'],
  },
  {
    state: 'Yobe',
    cities: ['Damaturu', 'Potiskum', 'Gashua', 'Nguru', 'Geidam', 'Buni Yadi', 'Fika', 'Jakusko', 'Yusufari', 'Machina'],
  },
  {
    state: 'Zamfara',
    cities: ['Gusau', 'Kaura Namoda', 'Talata Mafara', 'Anka', 'Zurmi', 'Maru', 'Bungudu', 'Tsafe', 'Shinkafi', 'Birnin Magaji'],
  },
];

export const NIGERIA_STATES = NIGERIA_LOCATIONS.map((entry) => entry.state);

export function getCitiesForState(state: string): string[] {
  return NIGERIA_LOCATIONS.find((entry) => entry.state === state)?.cities ?? [];
}
