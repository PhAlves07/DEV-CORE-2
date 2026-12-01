// Import traz dependencias usadas por este arquivo.
import {
    View,
    Text,
    Image,
    TextInput,
    ScrollView,
    TouchableOpacity,
} from 'react-native';
/* IMPORTAR ICONES */
// Biblioteca de icones usada para melhorar a comunicacao visual dos botoes e cards.
import { Feather, Ionicons } from '@expo/vector-icons';
/* IMPORTAR CSS */
// Arquivo de estilos que separa a aparencia da logica da tela.
import styles from './styles';
/* IMPORTAR CARROSSEL */
// Import traz dependencias usadas por este arquivo.
import ServiceCard from '../../components/ServiceCard';
/* IMPORTAR ASYNC */
// AsyncStorage guarda dados simples no aparelho, como o usuario logado.
import AsyncStorage from '@react-native-async-storage/async-storage';
// React permite criar componentes e usar recursos como hooks.
import { useEffect } from 'react';
/* IMPORTAR USESTATE */
// React permite criar componentes e usar recursos como hooks.
import { useState } from 'react';
/* IMPORTAR ICONES LUCIDE */
// Import traz dependencias usadas por este arquivo.
import {
    Zap,
    Wrench,
    Paintbrush,
    Key,
    Hammer,
    Ellipsis,
} from 'lucide-react-native';
// IMPORT API
import api from '../../services/api';


export default function HomeScreen({ navigation }: any) {


    const [user, setUser] = useState<any>(null);

    const [userName, setUserName] = useState('');

    const [searchText, setSearchText] = useState('');

    const [isProvider, setIsProvider] = useState<boolean | null>(null);


    // Funcao assincrona usada para buscar/salvar dados ou executar uma acao do usuario.
    const handleProfile = async () => {
        const storedUser = await AsyncStorage.getItem('@user');

        if (storedUser) {
            navigation.navigate('Profile', {
                user: JSON.parse(storedUser),
            });
        } else {
            navigation.navigate('Login' as never);
        }
    };



    // Hook executado para carregar dados ou reagir a mudancas de parametros/estado.
    useEffect(() => {
        loadUser();

        const unsubscribe = navigation.addListener('focus', loadUser);

        return unsubscribe;
    }, [navigation]);

    // Funcao assincrona usada para buscar/salvar dados ou executar uma acao do usuario.
    const loadUser = async () => {
        const userData = await AsyncStorage.getItem('@user');

        if (userData) {
            const user = JSON.parse(userData);

            setUser(user);
            setUserName(user.name);

            try {
                await api.get(`/providers/user/${user.id}`);
                setIsProvider(true);
            } catch {
                setIsProvider(false);
            }
        } else {
            setUser(null);
            setUserName('');
            setIsProvider(null);
        }
    };


    const handleSearchProviders = () => {
        const search = searchText.trim();

        // Abre outra tela do aplicativo, podendo enviar parametros para ela.
        navigation.navigate('ProvidersFeed', {
            search: search || undefined,
        });
    };

    const categories = [
        {
            id: 1,
            name: 'Eletricista',
            icon: Zap,
        },
        {
            id: 2,
            name: 'Encanador',
            icon: Wrench,
        },
        {
            id: 3,
            name: 'Pintor',
            icon: Paintbrush,
        },
        {
            id: 4,
            name: 'Chaveiro',
            icon: Key,
        },
        {
            id: 5,
            name: 'Pedreiro',
            icon: Hammer,
        },
        {
            id: 6,
            name: 'Outros',
            icon: Ellipsis,
        },
    ];
    const firstName = userName.split(' ')[0];
    const showProviderBanner = !user || isProvider === false;

    return (

        <ScrollView style={styles.container}>
            {/* HEADER */}
            <View style={styles.header}>
                <Image
                    source={require('../../assets/logo.png')}
                    style={styles.logo} />

                <View style={styles.headerRight}>
                    {user ? (
                        <TouchableOpacity
                            style={styles.profileButton}
                            onPress={handleProfile}
                        >
                            <Feather name="user" size={20} color="#000" />
                            <Text style={styles.profileButtonText} numberOfLines={1}>
                                {firstName}
                            </Text>
                        </TouchableOpacity>
                    ) : (
                        <>
                            <TouchableOpacity
                                style={styles.loginButton}
                                onPress={() => navigation.navigate('Login' as never)}
                            >
                                <Text style={styles.loginButtonText}>Entrar</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.registerButton}
                                onPress={() => navigation.navigate('Register' as never)}
                            >
                                <Text style={styles.registerButtonText}>Cadastrar</Text>
                            </TouchableOpacity>
                        </>
                    )}
                </View>
            </View>
            <Text style={styles.greeting}>

                {
                    userName
                        ? `Olá, ${userName} 👋`
                        : 'Olá 👋'
                }

            </Text>

            {/* TEXTO */}
            <Text style={styles.description}>
                Encontre profissionais e contrate serviços por tudo que precisar
            </Text>
            {/* CHAMADO PARA PROFISSIONAIS */}
            {showProviderBanner && (
                <TouchableOpacity
                    style={styles.providerBanner}
                    onPress={() =>
                        user
                            ? navigation.navigate('Provider')
                            : navigation.navigate('Register' as never)
                    }
                >
                    <View style={styles.providerBannerIcon}>
                        <Feather name="briefcase" size={22} color="#fff" />
                    </View>

                    <View style={{ flex: 1 }}>
                        <Text style={styles.providerBannerTitle}>
                            Quer oferecer seus serviços?
                        </Text>
                        <Text style={styles.providerBannerText}>
                            {user
                                ? 'Torne-se um profissional'
                                : 'Cadastre-se como profissional'}
                        </Text>
                    </View>

                    <Feather name="chevron-right" size={22} color="#F58634" />
                </TouchableOpacity>
            )}

            {/* PESQUISA */}
            <View style={styles.searchContainer}>
                <TextInput
                    placeholder="No que você está procurando?"
                    style={styles.input}
                    value={searchText}
                    onChangeText={setSearchText}
                    returnKeyType="search"
                    onSubmitEditing={handleSearchProviders}
                />

                <TouchableOpacity
                    style={styles.searchButton}
                    onPress={handleSearchProviders}
                >
                    <Ionicons
                        name="search"
                        size={20}
                        color="#777"
                    />
                </TouchableOpacity>
            </View>

            {/* BOTÃO */}
            <TouchableOpacity
                style={styles.button}
                onPress={handleSearchProviders}
            >
                <Text style={styles.buttonText}>
                    Pesquisar
                </Text>
            </TouchableOpacity>

            {/* TÍTULO */}
            <Text style={styles.sectionTitle}>
                Top Serviços requisitados
            </Text>
            <View style={styles.categoriesContainer}>
                {categories.map((item) => {
                    const Icon = item.icon;

                    return (
                        <TouchableOpacity
                            key={item.id}
                            style={styles.card}
                            onPress={() => {
                                // Abre outra tela do aplicativo, podendo enviar parametros para ela.
                                navigation.navigate('ProvidersFeed', {
                                    profession: item.name === 'Outros'
                                        ? undefined
                                        : item.name,
                                });
                            }}
                        >
                            <Icon size={38} color="#F28C38" />

                            <Text style={styles.cardText}>
                                {item.name}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </View>
        </ScrollView>

    );
}
